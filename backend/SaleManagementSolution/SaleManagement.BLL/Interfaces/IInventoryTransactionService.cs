using SaleManagement.Entities;

namespace SaleManagement.BLL
{
    public interface IInventoryTransactionService : IBaseService<InventoryTransaction>
    {
        Task<IEnumerable<InventoryTransaction>> GetByProductIdAsync(int productId);
    }
}
