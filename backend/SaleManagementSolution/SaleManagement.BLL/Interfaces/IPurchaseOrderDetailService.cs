using SaleManagement.Entities;

namespace SaleManagement.BLL
{
    public interface IPurchaseOrderDetailService : IBaseService<PurchaseOrderDetail>
    {
        Task<IEnumerable<PurchaseOrderDetail>> GetByOrderIdAsync(int poId);
    }
}
