using Microsoft.AspNetCore.Mvc;
using SaleManagement.BLL;
using SaleManagement.Entities;

namespace SaleManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductController : ControllerBase
    {
        private readonly IProductService _productService;
        private readonly ExcelService _excelService;

        public ProductController(IProductService productService, ExcelService excelService)
        {
            _productService = productService;
            _excelService = excelService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var products = await _productService.GetAllAsync();
            var result = products.Select(p => new ProductDto
            {
                ProductId = p.ProductId,
                Name = p.Name,
                Category = p.Category,
                Price = p.Price,
                Unit = p.Unit
            });
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var product = await _productService.GetByIdAsync(id);
            if (product == null) return NotFound();

            return Ok(new ProductDto
            {
                ProductId = product.ProductId,
                Name = product.Name,
                Category = product.Category,
                Price = product.Price,
                Unit = product.Unit
            });
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] ProductCreateDto dto)
        {
            var product = new Product
            {
                Name = dto.Name,
                Category = dto.Category,
                Price = dto.Price,
                Unit = dto.Unit
            };
            var created = await _productService.CreateAsync(product);
            return CreatedAtAction(nameof(GetById), new { id = created.ProductId }, created);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] ProductUpdateDto dto)
        {
            if (id != dto.ProductId) return BadRequest("ID mismatch");

            var existing = await _productService.GetByIdAsync(id);
            if (existing == null) return NotFound();

            existing.Name = dto.Name;
            existing.Category = dto.Category;
            existing.Price = dto.Price;
            existing.Unit = dto.Unit;

            var updated = await _productService.UpdateAsync(existing);
            return Ok(new ProductDto
            {
                ProductId = updated.ProductId,
                Name = updated.Name,
                Category = updated.Category,
                Price = updated.Price,
                Unit = updated.Unit
            });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _productService.DeleteAsync(id);
            if (!deleted) return NotFound();
            return NoContent();
        }

        [HttpGet("export")]
        public async Task<IActionResult> ExportProducts()
        {
            var excelBytes = await _excelService.ExportProductsToExcelAsync();
            return File(excelBytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "Products.xlsx");
        }

        [HttpPost("import")]
        [RequestSizeLimit(10 * 1024 * 1024)]
        public async Task<IActionResult> ImportProducts([FromForm] IFormFile file)
        {
            try
            {
                if (file == null || file.Length == 0) return BadRequest("File không hợp lệ");
                if (!file.FileName.EndsWith(".xlsx", StringComparison.OrdinalIgnoreCase))
                    return BadRequest("Chỉ hỗ trợ file .xlsx");

                using var stream = new MemoryStream();
                await file.CopyToAsync(stream);
                var (importedCount, errors) = await _excelService.ImportProductsFromExcelAsync(stream);
                return Ok(new { ImportedCount = importedCount, Errors = errors });
            }
            catch (Exception ex)
            {
                return BadRequest(new { Message = "Import failed: " + ex.Message });
            }
        }
    }
}