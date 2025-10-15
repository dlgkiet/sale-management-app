using SaleManagement.DAL;
using SaleManagement.Entities;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace SaleManagement.BLL
{
    public class ProductService : BaseService<Product>, IProductService
    {
        private readonly IProductRepository _productRepository;

        public ProductService(IProductRepository productRepository)
            : base(productRepository)
        {
            _productRepository = productRepository;
        }

        public async Task<IEnumerable<Product>> GetByCategoryAsync(string category)
        {
            var products = await _productRepository.GetAllAsync();
            return products.Where(p => p.Category == category);
        }
    }
}
