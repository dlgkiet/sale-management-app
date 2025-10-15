using System.Collections.Generic;
using System.Threading.Tasks;

namespace SaleManagement.DAL
{
    public interface IBaseRepository<TEntity> where TEntity : class
    {
        Task<List<TEntity>> GetAllAsync();
        Task<TEntity?> GetByIdAsync<TKey>(TKey id);
        Task<TEntity> AddAsync(TEntity entity);
        Task<TEntity> UpdateAsync(TEntity entity);
        Task<bool> DeleteAsync<TKey>(TKey id);
    }
}
