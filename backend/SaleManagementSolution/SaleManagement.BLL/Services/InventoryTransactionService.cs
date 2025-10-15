using SaleManagement.DAL;
using SaleManagement.Entities;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace SaleManagement.BLL
{
    public class InventoryTransactionService : BaseService<InventoryTransaction>, IInventoryTransactionService
    {
        private readonly IInventoryTransactionRepository _inventoryTransactionRepository;

        public InventoryTransactionService(IInventoryTransactionRepository inventoryTransactionRepository)
            : base(inventoryTransactionRepository)
        {
            _inventoryTransactionRepository = inventoryTransactionRepository;
        }

        public async Task<IEnumerable<InventoryTransaction>> GetByProductIdAsync(int productId)
        {
            var list = await _inventoryTransactionRepository.GetAllAsync();
            return list.Where(t => t.ProductId == productId);
        }
    }
}
