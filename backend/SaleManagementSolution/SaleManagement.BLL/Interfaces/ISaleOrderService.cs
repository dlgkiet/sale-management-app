using SaleManagement.Entities;

namespace SaleManagement.BLL
{
    public interface ISaleOrderService : IBaseService<SaleOrder>
    {
        Task<IEnumerable<SaleOrder>> GetByCustomerIdAsync(int customerId);
    }
}
