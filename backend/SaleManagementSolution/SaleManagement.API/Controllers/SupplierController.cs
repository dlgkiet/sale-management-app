using Microsoft.AspNetCore.Mvc;
using SaleManagement.BLL;
using SaleManagement.Entities;

namespace SaleManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SupplierController : ControllerBase
    {
        private readonly ISupplierService _supplierService;
        private readonly ExcelService _excelService;

        public SupplierController(ISupplierService supplierService, ExcelService excelService)
        {
            _supplierService = supplierService;
            _excelService = excelService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var suppliers = await _supplierService.GetAllAsync();
            var result = suppliers.Select(s => new SupplierDto
            {
                SupplierId = s.SupplierId,
                Name = s.Name,
                Phone = s.Phone,
                Email = s.Email,
                Address = s.Address,
                Status = s.Status
            });
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var supplier = await _supplierService.GetByIdAsync(id);
            if (supplier == null) return NotFound();

            return Ok(new SupplierDto
            {
                SupplierId = supplier.SupplierId,
                Name = supplier.Name,
                Phone = supplier.Phone,
                Email = supplier.Email,
                Address = supplier.Address,
                Status = supplier.Status
            });
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] SupplierCreateDto dto)
        {
            var supplier = new Supplier
            {
                Name = dto.Name,
                Phone = dto.Phone,
                Email = dto.Email,
                Address = dto.Address,
                Status = dto.Status
            };
            var created = await _supplierService.CreateAsync(supplier);
            return CreatedAtAction(nameof(GetById), new { id = created.SupplierId }, created);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] SupplierUpdateDto dto)
        {
            if (id != dto.SupplierId) return BadRequest("ID mismatch");

            var existing = await _supplierService.GetByIdAsync(id);
            if (existing == null) return NotFound();

            existing.Name = dto.Name;
            existing.Phone = dto.Phone;
            existing.Email = dto.Email;
            existing.Address = dto.Address;
            existing.Status = dto.Status;

            var updated = await _supplierService.UpdateAsync(existing);
            return Ok(new SupplierDto
            {
                SupplierId = updated.SupplierId,
                Name = updated.Name,
                Phone = updated.Phone,
                Email = updated.Email,
                Address = updated.Address,
                Status = updated.Status
            });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _supplierService.DeleteAsync(id);
            if (!deleted) return NotFound();
            return NoContent();
        }

        [HttpGet("export")]
        public async Task<IActionResult> ExportSuppliers()
        {
            var excelBytes = await _excelService.ExportSuppliersToExcelAsync();
            return File(excelBytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "Suppliers.xlsx");
        }

        [HttpPost("import")]
        [RequestSizeLimit(10 * 1024 * 1024)]
        public async Task<IActionResult> ImportSuppliers([FromForm] IFormFile file)
        {
            try
            {
                if (file == null || file.Length == 0) return BadRequest("File không hợp lệ");
                if (!file.FileName.EndsWith(".xlsx", StringComparison.OrdinalIgnoreCase))
                    return BadRequest("Chỉ hỗ trợ file .xlsx");

                using var stream = new MemoryStream();
                await file.CopyToAsync(stream);
                var (importedCount, errors) = await _excelService.ImportSuppliersFromExcelAsync(stream);
                return Ok(new { ImportedCount = importedCount, Errors = errors });
            }
            catch (Exception ex)
            {
                return BadRequest(new { Message = "Import failed: " + ex.Message });
            }
        }
    }
}