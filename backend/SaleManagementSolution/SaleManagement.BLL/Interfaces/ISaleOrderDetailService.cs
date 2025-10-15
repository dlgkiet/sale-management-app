using SaleManagement.Entities;

namespace SaleManagement.BLL
{
    public interface ISaleOrderDetailService : IBaseService<SaleOrderDetail>
    {
        Task<IEnumerable<SaleOrderDetail>> GetByOrderIdAsync(int soId);
    }
}
