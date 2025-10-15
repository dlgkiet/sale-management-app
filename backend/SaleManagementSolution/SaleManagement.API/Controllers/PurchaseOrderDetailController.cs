using Microsoft.AspNetCore.Mvc;
using SaleManagement.BLL;
using SaleManagement.Entities;

namespace SaleManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PurchaseOrderDetailController : ControllerBase
    {
        private readonly IPurchaseOrderDetailService _service;

        public PurchaseOrderDetailController(IPurchaseOrderDetailService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var details = await _service.GetAllAsync();
            var result = details.Select(d => new PurchaseOrderDetailDto
            {
                PoDetailId = d.PoDetailId,
                PoId = d.PoId,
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

            return Ok(new PurchaseOrderDetailDto
            {
                PoDetailId = detail.PoDetailId,
                PoId = detail.PoId,
                ProductId = detail.ProductId,
                Quantity = detail.Quantity,
                UnitPrice = detail.UnitPrice
            });
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] PurchaseOrderDetailCreateDto dto)
        {
            var detail = new PurchaseOrderDetail
            {
                PoId = dto.PoId,
                ProductId = dto.ProductId,
                Quantity = dto.Quantity,
                UnitPrice = dto.UnitPrice
            };
            var created = await _service.CreateAsync(detail);
            var result = new PurchaseOrderDetailDto
            {
                PoDetailId = created.PoDetailId,
                PoId = created.PoId,
                ProductId = created.ProductId,
                Quantity = created.Quantity,
                UnitPrice = created.UnitPrice
            };
            return CreatedAtAction(nameof(GetById), new { id = result.PoDetailId }, result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] PurchaseOrderDetailUpdateDto dto)
        {
            if (id != dto.PoDetailId) return BadRequest("ID mismatch");

            var existing = await _service.GetByIdAsync(id);
            if (existing == null) return NotFound();

            existing.PoId = dto.PoId;
            existing.ProductId = dto.ProductId;
            existing.Quantity = dto.Quantity;
            existing.UnitPrice = dto.UnitPrice;

            var updated = await _service.UpdateAsync(existing);
            return Ok(new PurchaseOrderDetailDto
            {
                PoDetailId = updated.PoDetailId,
                PoId = updated.PoId,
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