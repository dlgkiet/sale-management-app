using Microsoft.AspNetCore.Mvc;
using SaleManagement.BLL;
using SaleManagement.Entities;

namespace SaleManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SaleOrderDetailController : ControllerBase
    {
        private readonly ISaleOrderDetailService _service;

        public SaleOrderDetailController(ISaleOrderDetailService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var details = await _service.GetAllAsync();
            var result = details.Select(d => new SaleOrderDetailDto
            {
                SoDetailId = d.SoDetailId,
                SoId = d.SoId,
                ProductId = d.ProductId,
                Quantity = d.Quantity,
                UnitPrice = d.UnitPrice
            });
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var detail = await _service.GetByIdAsync(id);
            if (detail == null) return NotFound();

            return Ok(new SaleOrderDetailDto
            {
                SoDetailId = detail.SoDetailId,
                SoId = detail.SoId,
                ProductId = detail.ProductId,
                Quantity = detail.Quantity,
                UnitPrice = detail.UnitPrice
            });
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] SaleOrderDetailCreateDto dto)
        {
            var detail = new SaleOrderDetail
            {
                SoId = dto.SoId,
                ProductId = dto.ProductId,
                Quantity = dto.Quantity,
                UnitPrice = dto.UnitPrice
            };
            var created = await _service.CreateAsync(detail);
            var result = new SaleOrderDetailDto
            {
                SoDetailId = created.SoDetailId,
                SoId = created.SoId,
                ProductId = created.ProductId,
                Quantity = created.Quantity,
                UnitPrice = created.UnitPrice
            };
            return CreatedAtAction(nameof(GetById), new { id = result.SoDetailId }, result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] SaleOrderDetailUpdateDto dto)
        {
            if (id != dto.SoDetailId) return BadRequest("ID mismatch");

            var existing = await _service.GetByIdAsync(id);
            if (existing == null) return NotFound();

            existing.SoId = dto.SoId;
            existing.ProductId = dto.ProductId;
            existing.Quantity = dto.Quantity;
            existing.UnitPrice = dto.UnitPrice;

            var updated = await _service.UpdateAsync(existing);
            return Ok(new SaleOrderDetailDto
            {
                SoDetailId = updated.SoDetailId,
                SoId = updated.SoId,
                ProductId = updated.ProductId,
                Quantity = updated.Quantity,
                UnitPrice = updated.UnitPrice
            });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var success = await _service.DeleteAsync(id);
            return success ? NoContent() : NotFound();
        }
    }
}