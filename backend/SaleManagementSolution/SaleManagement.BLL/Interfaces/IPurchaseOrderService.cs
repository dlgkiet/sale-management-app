using SaleManagement.Entities;

namespace SaleManagement.BLL
{
    public interface IPurchaseOrderService : IBaseService<PurchaseOrder>
    {
        Task<IEnumerable<PurchaseOrder>> GetBySupplierIdAsync(int supplierId);
    }
}
