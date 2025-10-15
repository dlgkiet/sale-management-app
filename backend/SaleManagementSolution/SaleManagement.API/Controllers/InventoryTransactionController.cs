using Microsoft.AspNetCore.Mvc;
using Microsoft.OpenApi.Models;
using SaleManagement.BLL;
using SaleManagement.Entities;
using System.Collections.Generic;

namespace SaleManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class InventoryTransactionController : ControllerBase
    {
        private readonly IInventoryTransactionService _service;

        public InventoryTransactionController(IInventoryTransactionService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var list = await _service.GetAllAsync();
            var result = list.Select(i => new InventoryTransactionDto
            {
                TransactionId = i.TransactionId,
                TransactionDate = i.TransactionDate,
                Type = i.Type,
                ProductId = i.ProductId,
                WarehouseId = i.WarehouseId,
                Quantity = i.Quantity,
                ReferenceType = i.ReferenceType,
                ReferenceId = i.ReferenceId
            });
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var i = await _service.GetByIdAsync(id);
            if (i == null)
                return NotFound();
            return Ok(new InventoryTransactionDto
            {
                TransactionId = i.TransactionId,
                TransactionDate = i.TransactionDate,
                Type = i.Type,
                ProductId = i.ProductId,
                WarehouseId = i.WarehouseId,
                Quantity = i.Quantity,
                ReferenceType = i.ReferenceType,
                ReferenceId = i.ReferenceId
            });
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] InventoryTransactionCreateDto dto)
        {
            var result = new InventoryTransaction
            {
                TransactionDate = dto.TransactionDate,
                Type = dto.Type,
                ProductId = dto.ProductId,
                WarehouseId = dto.WarehouseId,
                Quantity = dto.Quantity,
                ReferenceType = dto.ReferenceType,
                ReferenceId = dto.ReferenceId
            };
            var created = await _service.CreateAsync(result);
            return Ok(created);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] InventoryTransactionUpdateDto dto)
        {
            if (id != dto.TransactionId) return BadRequest("ID mismatch");

            var existing = await _service.GetByIdAsync(id);
            if (existing == null) return NotFound();

            existing.TransactionDate = dto.TransactionDate;
            existing.Type = dto.Type;
            existing.ProductId = dto.ProductId;
            existing.WarehouseId = dto.WarehouseId;
            existing.Quantity = dto.Quantity;
            existing.ReferenceType = dto.ReferenceType;
            existing.ReferenceId = dto.ReferenceId;

            var updated = await _service.UpdateAsync(existing);
            return Ok(updated);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var success = await _service.DeleteAsync(id);
            if (!success)
                return NotFound();
            return NoContent();
        }
    }
}
