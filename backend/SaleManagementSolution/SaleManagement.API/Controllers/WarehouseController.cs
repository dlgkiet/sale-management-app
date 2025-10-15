using Microsoft.AspNetCore.Mvc;
using SaleManagement.BLL;
using SaleManagement.Entities;

namespace SaleManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class WarehouseController : ControllerBase
    {
        private readonly IWarehouseService _warehouseService;

        public WarehouseController(IWarehouseService warehouseService)
        {
            _warehouseService = warehouseService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var warehouses = await _warehouseService.GetAllAsync();
            var result = warehouses.Select(w => new WarehouseDto
            {
                WarehouseId = w.WarehouseId,
                Name = w.Name,
                Location = w.Location
            });
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var warehouse = await _warehouseService.GetByIdAsync(id);
            if (warehouse == null) return NotFound();

            return Ok(new WarehouseDto
            {
                WarehouseId = warehouse.WarehouseId,
                Name = warehouse.Name,
                Location = warehouse.Location
            });
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] WarehouseCreateDto dto)
        {
            var warehouse = new Warehouse
            {
                Name = dto.Name,
                Location = dto.Location
            };
            var created = await _warehouseService.CreateAsync(warehouse);
            var result = new WarehouseDto
            {
                WarehouseId = created.WarehouseId,
                Name = created.Name,
                Location = created.Location
            };
            return CreatedAtAction(nameof(GetById), new { id = result.WarehouseId }, result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] WarehouseUpdateDto dto)
        {
            if (id != dto.WarehouseId) return BadRequest("ID mismatch");

            var existing = await _warehouseService.GetByIdAsync(id);
            if (existing == null) return NotFound();

            existing.Name = dto.Name;
            existing.Location = dto.Location;

            var updated = await _warehouseService.UpdateAsync(existing);
            return Ok(new WarehouseDto
            {
                WarehouseId = updated.WarehouseId,
                Name = updated.Name,
                Location = updated.Location
            });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var success = await _warehouseService.DeleteAsync(id);
            return success ? NoContent() : NotFound();
        }
    }
}