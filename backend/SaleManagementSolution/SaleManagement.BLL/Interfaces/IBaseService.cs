using System.Collections.Generic;
using System.Threading.Tasks;

namespace SaleManagement.BLL
{
    public interface IBaseService<T>
    {
        Task<IEnumerable<T>> GetAllAsync();
        Task<T?> GetByIdAsync<TKey>(TKey id);
        Task<T> CreateAsync(T entity);
        Task<T> UpdateAsync(T entity);
        Task<bool> DeleteAsync<TKey>(TKey id);
    }
}