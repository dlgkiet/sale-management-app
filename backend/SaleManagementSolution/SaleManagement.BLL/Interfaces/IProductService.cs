using SaleManagement.Entities;

namespace SaleManagement.BLL
{
    public interface IProductService : IBaseService<Product>
    {
        Task<IEnumerable<Product>> GetByCategoryAsync(string category);
    }
}
