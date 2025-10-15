using SaleManagement.Entities;

namespace SaleManagement.BLL
{
    public interface IOrderStatusService : IBaseService<OrderStatus>
    {
        Task<OrderStatus?> GetByNameAsync(string name);
    }
}
