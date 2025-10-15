using SaleManagement.Entities;

namespace SaleManagement.BLL
{
    public interface ISupplierService : IBaseService<Supplier>
    {
        Task<IEnumerable<Supplier>> GetActiveSuppliersAsync();
    }
}
