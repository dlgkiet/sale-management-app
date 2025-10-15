using Microsoft.AspNetCore.Mvc;
using SaleManagement.BLL;
using SaleManagement.Entities;

namespace SaleManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrderStatusController : ControllerBase
    {
        private readonly IOrderStatusService _service;

        public OrderStatusController(IOrderStatusService service)
        {
            _service = service;
        }

        // GET: api/orderstatus
        [HttpGet]
        public async Task<ActionResult<IEnumerable<OrderStatusDto>>> GetAll()
        {
            var list = await _service.GetAllAsync();

            var result = list.Select(s => new OrderStatusDto
            {
                StatusId = s.StatusId,
                StatusName = s.StatusName
            });

            return Ok(result);
        }

        // GET: api/orderstatus/1
        [HttpGet("{id}")]
        public async Task<ActionResult<OrderStatusDto>> GetById(byte id)
        {
            var item = await _service.GetByIdAsync(id);
            if (item == null)
                return NotFound();

            var dto = new OrderStatusDto
            {
                StatusId = item.StatusId,
                StatusName = item.StatusName
            };

            return Ok(dto);
        }

        // POST: api/orderstatus
        [HttpPost]
        public async Task<ActionResult<OrderStatusDto>> Create([FromBody] OrderStatusCreateDto dto)
        {
            var entity = new OrderStatus
            {
                StatusName = dto.StatusName
            };

            var created = await _service.CreateAsync(entity);

            var result = new OrderStatusDto
            {
                StatusId = created.StatusId,
                StatusName = created.StatusName
            };

            return CreatedAtAction(nameof(GetById), new { id = result.StatusId }, result);
        }

        // PUT: api/orderstatus/1
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(byte id, [FromBody] OrderStatusUpdateDto dto)
        {
            if (id != dto.StatusId)
                return BadRequest("ID không khớp.");

            var existing = await _service.GetByIdAsync(id);
            if (existing == null)
                return NotFound();

            existing.StatusName = dto.StatusName;

            var updated = await _service.UpdateAsync(existing);

            var result = new OrderStatusDto
            {
                StatusId = updated.StatusId,
                StatusName = updated.StatusName
            };

            return Ok(result);
        }

        // DELETE: api/orderstatus/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(byte id)
        {
            var success = await _service.DeleteAsync(id);
            if (!success)
                return NotFound();

            return NoContent();
        }
    }
}
