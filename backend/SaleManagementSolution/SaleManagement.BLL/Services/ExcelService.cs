using OfficeOpenXml;
using OfficeOpenXml.Style;
using SaleManagement.DAL;
using SaleManagement.Entities;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading.Tasks;

namespace SaleManagement.BLL
{
    public class ExcelService
    {
        private readonly ICustomerService _customerService;
        private readonly ISupplierService _supplierService;
        private readonly IProductService _productService;

        // Khởi tạo tĩnh để thiết lập license cho EPPlus 8+
        static ExcelService()
        {
            ExcelPackage.License.SetNonCommercialOrganization("SaleManagementApp");
        }

        public ExcelService(ICustomerService customerService, ISupplierService supplierService, IProductService productService)
        {
            _customerService = customerService;
            _supplierService = supplierService;
            _productService = productService;
        }

        // Export Customers
        public async Task<byte[]> ExportCustomersToExcelAsync()
        {
            var customers = await _customerService.GetAllAsync();
            var exportDtos = customers.Select(c => new CustomerExportDto
            {
                CustomerId = c.CustomerId,
                Name = c.Name,
                Phone = c.Phone,
                Email = c.Email,
                Address = c.Address,
                Status = c.Status
            }).ToList();

            using var package = new ExcelPackage();
            var worksheet = package.Workbook.Worksheets.Add("Customers");

            // Header
            worksheet.Cells[1, 1].Value = "Customer ID";
            worksheet.Cells[1, 2].Value = "Name";
            worksheet.Cells[1, 3].Value = "Phone";
            worksheet.Cells[1, 4].Value = "Email";
            worksheet.Cells[1, 5].Value = "Address";
            worksheet.Cells[1, 6].Value = "Status";

            // Style header
            using (var range = worksheet.Cells[1, 1, 1, 6])
            {
                range.Style.Font.Bold = true;
                range.Style.Fill.PatternType = ExcelFillStyle.Solid;
                range.Style.Fill.BackgroundColor.SetColor(System.Drawing.Color.LightBlue);
            }

            // Data
            for (int i = 0; i < exportDtos.Count; i++)
            {
                var row = i + 2;
                worksheet.Cells[row, 1].Value = exportDtos[i].CustomerId;
                worksheet.Cells[row, 2].Value = exportDtos[i].Name;
                worksheet.Cells[row, 3].Value = exportDtos[i].Phone;
                worksheet.Cells[row, 4].Value = exportDtos[i].Email;
                worksheet.Cells[row, 5].Value = exportDtos[i].Address;
                worksheet.Cells[row, 6].Value = exportDtos[i].Status ? "Active" : "Inactive";
            }

            worksheet.Cells.AutoFitColumns();
            return package.GetAsByteArray();
        }

        // Import Customers
        public async Task<(int ImportedCount, List<string> Errors)> ImportCustomersFromExcelAsync(Stream stream)
        {
            if (stream == null || stream.Length == 0) throw new ArgumentException("File không hợp lệ");

            var errors = new List<string>();
            var importedCount = 0;

            using var package = new ExcelPackage(stream);
            var worksheet = package.Workbook.Worksheets[0];
            var rowCount = worksheet.Dimension?.Rows ?? 0;

            for (int row = 2; row <= rowCount; row++)
            {
                try
                {
                    var name = worksheet.Cells[row, 2].Value?.ToString()?.Trim();
                    if (string.IsNullOrEmpty(name))
                    {
                        errors.Add($"Row {row}: Name is required");
                        continue;
                    }

                    var dto = new CustomerImportDto
                    {
                        Name = name,
                        Phone = worksheet.Cells[row, 3].Value?.ToString()?.Trim() ?? string.Empty,
                        Email = worksheet.Cells[row, 4].Value?.ToString()?.Trim() ?? string.Empty,
                        Address = worksheet.Cells[row, 5].Value?.ToString()?.Trim() ?? string.Empty,
                        Status = worksheet.Cells[row, 6].Value?.ToString()?.Trim()?.ToLower() == "active"
                    };

                    if (!string.IsNullOrEmpty(dto.Email) && !IsValidEmail(dto.Email))
                    {
                        errors.Add($"Row {row}: Invalid email format: {dto.Email}");
                        continue;
                    }

                    var customer = new Customer
                    {
                        Name = dto.Name,
                        Phone = dto.Phone,
                        Email = dto.Email,
                        Address = dto.Address,
                        Status = dto.Status
                    };

                    await _customerService.CreateAsync(customer);
                    importedCount++;
                }
                catch (Exception ex)
                {
                    errors.Add($"Row {row}: Error: {ex.Message}");
                }
            }

            return (importedCount, errors);
        }

        // Export Suppliers
        public async Task<byte[]> ExportSuppliersToExcelAsync()
        {
            var suppliers = await _supplierService.GetAllAsync();
            var exportDtos = suppliers.Select(s => new SupplierExportDto
            {
                SupplierId = s.SupplierId,
                Name = s.Name,
                Phone = s.Phone,
                Email = s.Email,
                Address = s.Address,
                Status = s.Status
            }).ToList();

            using var package = new ExcelPackage();
            var worksheet = package.Workbook.Worksheets.Add("Suppliers");

            worksheet.Cells[1, 1].Value = "Supplier ID";
            worksheet.Cells[1, 2].Value = "Name";
            worksheet.Cells[1, 3].Value = "Phone";
            worksheet.Cells[1, 4].Value = "Email";
            worksheet.Cells[1, 5].Value = "Address";
            worksheet.Cells[1, 6].Value = "Status";

            using (var range = worksheet.Cells[1, 1, 1, 6])
            {
                range.Style.Font.Bold = true;
                range.Style.Fill.PatternType = ExcelFillStyle.Solid;
                range.Style.Fill.BackgroundColor.SetColor(System.Drawing.Color.LightBlue);
            }

            for (int i = 0; i < exportDtos.Count; i++)
            {
                var row = i + 2;
                worksheet.Cells[row, 1].Value = exportDtos[i].SupplierId;
                worksheet.Cells[row, 2].Value = exportDtos[i].Name;
                worksheet.Cells[row, 3].Value = exportDtos[i].Phone;
                worksheet.Cells[row, 4].Value = exportDtos[i].Email;
                worksheet.Cells[row, 5].Value = exportDtos[i].Address;
                worksheet.Cells[row, 6].Value = exportDtos[i].Status ? "Active" : "Inactive";
            }

            worksheet.Cells.AutoFitColumns();
            return package.GetAsByteArray();
        }

        // Import Suppliers
        public async Task<(int ImportedCount, List<string> Errors)> ImportSuppliersFromExcelAsync(Stream stream)
        {
            if (stream == null || stream.Length == 0) throw new ArgumentException("File không hợp lệ");

            var errors = new List<string>();
            var importedCount = 0;

            using var package = new ExcelPackage(stream);
            var worksheet = package.Workbook.Worksheets[0];
            var rowCount = worksheet.Dimension?.Rows ?? 0;

            for (int row = 2; row <= rowCount; row++)
            {
                try
                {
                    var name = worksheet.Cells[row, 2].Value?.ToString()?.Trim();
                    if (string.IsNullOrEmpty(name))
                    {
                        errors.Add($"Row {row}: Name is required");
                        continue;
                    }

                    var dto = new SupplierImportDto
                    {
                        Name = name,
                        Phone = worksheet.Cells[row, 3].Value?.ToString()?.Trim() ?? string.Empty,
                        Email = worksheet.Cells[row, 4].Value?.ToString()?.Trim() ?? string.Empty,
                        Address = worksheet.Cells[row, 5].Value?.ToString()?.Trim() ?? string.Empty,
                        Status = worksheet.Cells[row, 6].Value?.ToString()?.Trim()?.ToLower() == "active"
                    };

                    if (!string.IsNullOrEmpty(dto.Email) && !IsValidEmail(dto.Email))
                    {
                        errors.Add($"Row {row}: Invalid email format: {dto.Email}");
                        continue;
                    }

                    var supplier = new Supplier
                    {
                        Name = dto.Name,
                        Phone = dto.Phone,
                        Email = dto.Email,
                        Address = dto.Address,
                        Status = dto.Status
                    };

                    await _supplierService.CreateAsync(supplier);
                    importedCount++;
                }
                catch (Exception ex)
                {
                    errors.Add($"Row {row}: Error: {ex.Message}");
                }
            }

            return (importedCount, errors);
        }

        // Export Products
        public async Task<byte[]> ExportProductsToExcelAsync()
        {
            var products = await _productService.GetAllAsync();
            var exportDtos = products.Select(p => new ProductExportDto
            {
                ProductId = p.ProductId,
                Name = p.Name,
                Category = p.Category,
                Price = p.Price,
                Unit = p.Unit
            }).ToList();

            using var package = new ExcelPackage();
            var worksheet = package.Workbook.Worksheets.Add("Products");

            worksheet.Cells[1, 1].Value = "Product ID";
            worksheet.Cells[1, 2].Value = "Name";
            worksheet.Cells[1, 3].Value = "Category";
            worksheet.Cells[1, 4].Value = "Price";
            worksheet.Cells[1, 5].Value = "Unit";

            using (var range = worksheet.Cells[1, 1, 1, 5])
            {
                range.Style.Font.Bold = true;
                range.Style.Fill.PatternType = ExcelFillStyle.Solid;
                range.Style.Fill.BackgroundColor.SetColor(System.Drawing.Color.LightBlue);
            }

            for (int i = 0; i < exportDtos.Count; i++)
            {
                var row = i + 2;
                worksheet.Cells[row, 1].Value = exportDtos[i].ProductId;
                worksheet.Cells[row, 2].Value = exportDtos[i].Name;
                worksheet.Cells[row, 3].Value = exportDtos[i].Category;
                worksheet.Cells[row, 4].Value = exportDtos[i].Price;
                worksheet.Cells[row, 5].Value = exportDtos[i].Unit;
            }

            worksheet.Cells.AutoFitColumns();
            return package.GetAsByteArray();
        }

        // Import Products
        public async Task<(int ImportedCount, List<string> Errors)> ImportProductsFromExcelAsync(Stream stream)
        {
            if (stream == null || stream.Length == 0) throw new ArgumentException("File không hợp lệ");

            var errors = new List<string>();
            var importedCount = 0;

            using var package = new ExcelPackage(stream);
            var worksheet = package.Workbook.Worksheets[0];
            var rowCount = worksheet.Dimension?.Rows ?? 0;

            for (int row = 2; row <= rowCount; row++)
            {
                try
                {
                    var name = worksheet.Cells[row, 2].Value?.ToString()?.Trim();
                    if (string.IsNullOrEmpty(name))
                    {
                        errors.Add($"Row {row}: Name is required");
                        continue;
                    }

                    var priceStr = worksheet.Cells[row, 4].Value?.ToString()?.Trim();
                    if (!decimal.TryParse(priceStr, out var price) || price < 0)
                    {
                        errors.Add($"Row {row}: Invalid price: {priceStr}");
                        continue;
                    }

                    var dto = new ProductImportDto
                    {
                        Name = name,
                        Category = worksheet.Cells[row, 3].Value?.ToString()?.Trim() ?? string.Empty,
                        Price = price,
                        Unit = worksheet.Cells[row, 5].Value?.ToString()?.Trim() ?? string.Empty
                    };

                    var product = new Product
                    {
                        Name = dto.Name,
                        Category = dto.Category,
                        Price = dto.Price,
                        Unit = dto.Unit
                    };

                    await _productService.CreateAsync(product);
                    importedCount++;
                }
                catch (Exception ex)
                {
                    errors.Add($"Row {row}: Error: {ex.Message}");
                }
            }

            return (importedCount, errors);
        }

        private bool IsValidEmail(string email)
        {
            try
            {
                var addr = new System.Net.Mail.MailAddress(email);
                return addr.Address == email;
            }
            catch
            {
                return false;
            }
        }
    }
}