using Microsoft.AspNetCore.Mvc;
using SaleManagement.BLL;
using SaleManagement.Entities;

namespace SaleManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SaleOrderController : ControllerBase
    {
        private readonly ISaleOrderService _service;

        public SaleOrderController(ISaleOrderService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var orders = await _service.GetAllAsync();
            var result = orders.Select(o => new SaleOrderDto
            {
                SoId = o.SoId,
                SoDate = o.SoDate,
                Status = o.Status,
                TotalAmount = o.TotalAmount,
                CustomerId = o.CustomerId
            });
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var order = await _service.GetByIdAsync(id);
            if (order == null) return NotFound();

            return Ok(new SaleOrderDto
            {
                SoId = order.SoId,
                SoDate = order.SoDate,
                Status = order.Status,
                TotalAmount = order.TotalAmount,
                CustomerId = order.CustomerId
            });
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] SaleOrderCreateDto dto)
        {
            var order = new SaleOrder
            {
                SoDate = dto.SoDate,
                Status = dto.Status,
                TotalAmount = dto.TotalAmount,
                CustomerId = dto.CustomerId
            };
            var created = await _service.CreateAsync(order);
            var result = new SaleOrderDto
            {
                SoId = created.SoId,
                SoDate = created.SoDate,
                Status = created.Status,
                TotalAmount = created.TotalAmount,
                CustomerId = created.CustomerId
            };
            return CreatedAtAction(nameof(GetById), new { id = result.SoId }, result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] SaleOrderUpdateDto dto)
        {
            if (id != dto.SoId) return BadRequest("ID mismatch");

            var existing = await _service.GetByIdAsync(id);
            if (existing == null) return NotFound();

            existing.SoDate = dto.SoDate;
            existing.Status = dto.Status;
            existing.TotalAmount = dto.TotalAmount;
            existing.CustomerId = dto.CustomerId;

            var updated = await _service.UpdateAsync(existing);
            return Ok(new SaleOrderDto
            {
                SoId = updated.SoId,
                SoDate = updated.SoDate,
                Status = updated.Status,
                TotalAmount = updated.TotalAmount,
                CustomerId = updated.CustomerId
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