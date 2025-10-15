using Microsoft.AspNetCore.Mvc;
using SaleManagement.BLL;
using SaleManagement.Entities;

namespace SaleManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CustomerController : ControllerBase
    {
        private readonly ICustomerService _customerService;
        private readonly ExcelService _excelService;

        public CustomerController(ICustomerService customerService, ExcelService excelService)
        {
            _customerService = customerService;
            _excelService = excelService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var customers = await _customerService.GetAllAsync();
            var result = customers.Select(c => new CustomerDto
            {
                CustomerId = c.CustomerId,
                Name = c.Name,
                Phone = c.Phone,
                Email = c.Email,
                Address = c.Address,
                Status = c.Status
            });
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var customer = await _customerService.GetByIdAsync(id);
            if (customer == null) return NotFound();

            return Ok(new CustomerDto
            {
                CustomerId = customer.CustomerId,
                Name = customer.Name,
                Phone = customer.Phone,
                Email = customer.Email,
                Address = customer.Address,
                Status = customer.Status
            });
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CustomerCreateDto dto)
        {
            var customer = new Customer
            {
                Name = dto.Name,
                Phone = dto.Phone,
                Email = dto.Email,
                Address = dto.Address,
                Status = dto.Status
            };
            var created = await _customerService.CreateAsync(customer);
            return Ok(created);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] CustomerUpdateDto dto)
        {
            if (id != dto.CustomerId) return BadRequest("ID mismatch");

            var existing = await _customerService.GetByIdAsync(id);
            if (existing == null) return NotFound();

            existing.Name = dto.Name;
            existing.Phone = dto.Phone;
            existing.Email = dto.Email;
            existing.Address = dto.Address;
            existing.Status = dto.Status;

            var updated = await _customerService.UpdateAsync(existing);
            return Ok(updated);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _customerService.DeleteAsync(id);
            if (!deleted) return NotFound();
            return NoContent();
        }

        [HttpGet("export")]
        public async Task<IActionResult> ExportCustomers()
        {
            var excelBytes = await _excelService.ExportCustomersToExcelAsync();
            return File(excelBytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "Customers.xlsx");
        }

        [HttpPost("import")]
        [RequestSizeLimit(10 * 1024 * 1024)]
        public async Task<IActionResult> ImportCustomers([FromForm] IFormFile file)
        {
            try
            {
                if (file == null || file.Length == 0) return BadRequest("File không hợp lệ");
                if (!file.FileName.EndsWith(".xlsx", StringComparison.OrdinalIgnoreCase))
                    return BadRequest("Chỉ hỗ trợ file .xlsx");

                using var stream = new MemoryStream();
                await file.CopyToAsync(stream);
                var (importedCount, errors) = await _excelService.ImportCustomersFromExcelAsync(stream);
                return Ok(new { ImportedCount = importedCount, Errors = errors });
            }
            catch (Exception ex)
            {
                return BadRequest(new { Message = "Import failed: " + ex.Message });
            }
        }
    }
}