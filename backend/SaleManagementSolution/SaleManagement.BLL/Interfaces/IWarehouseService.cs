using SaleManagement.Entities;

namespace SaleManagement.BLL
{
    public interface IWarehouseService : IBaseService<Warehouse>
    {
        Task<IEnumerable<Warehouse>> GetByLocationAsync(string location);
    }
}
