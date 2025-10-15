using SaleManagement.Entities;

namespace SaleManagement.BLL
{
    public interface ICustomerService : IBaseService<Customer>
    {
        Task<IEnumerable<Customer>> GetActiveCustomersAsync();
    }
}
