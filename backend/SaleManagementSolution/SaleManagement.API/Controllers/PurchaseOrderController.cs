using Microsoft.AspNetCore.Mvc;
using SaleManagement.BLL;
using SaleManagement.Entities;

namespace SaleManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PurchaseOrderController : ControllerBase
    {
        private readonly IPurchaseOrderService _service;

        public PurchaseOrderController(IPurchaseOrderService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var orders = await _service.GetAllAsync();
            var result = orders.Select(o => new PurchaseOrderDto
            {
                PoId = o.PoId,
                PoDate = o.PoDate,
                Status = o.Status,
                TotalAmount = o.TotalAmount,
                SupplierId = o.SupplierId
            });
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var order = await _service.GetByIdAsync(id);
            if (order == null) return NotFound();

            return Ok(new PurchaseOrderDto
            {
                PoId = order.PoId,
                PoDate = order.PoDate,
                Status = order.Status,
                TotalAmount = order.TotalAmount,
                SupplierId = order.SupplierId
            });
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] PurchaseOrderCreateDto dto)
        {
            var order = new PurchaseOrder
            {
                PoDate = dto.PoDate,
                Status = dto.Status,
                TotalAmount = dto.TotalAmount,
                SupplierId = dto.SupplierId
            };
            var created = await _service.CreateAsync(order);
            var result = new PurchaseOrderDto
            {
                PoId = created.PoId,
                PoDate = created.PoDate,
                Status = created.Status,
                TotalAmount = created.TotalAmount,
                SupplierId = created.SupplierId
            };
            return CreatedAtAction(nameof(GetById), new { id = result.PoId }, result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] PurchaseOrderUpdateDto dto)
        {
            if (id != dto.PoId) return BadRequest("ID mismatch");

            var existing = await _service.GetByIdAsync(id);
            if (existing == null) return NotFound();

            existing.PoDate = dto.PoDate;
            existing.Status = dto.Status;
            existing.TotalAmount = dto.TotalAmount;
            existing.SupplierId = dto.SupplierId;

            var updated = await _service.UpdateAsync(existing);
            return Ok(new PurchaseOrderDto
            {
                PoId = updated.PoId,
                PoDate = updated.PoDate,
                Status = updated.Status,
                TotalAmount = updated.TotalAmount,
                SupplierId = updated.SupplierId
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