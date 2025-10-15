using SaleManagement.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SaleManagement.DAL
{
    public class ProductRepository : BaseRepository<Product>, IProductRepository
    {
        public ProductRepository(SaleManagementDbContext context) : base(context)
        {
        }
    }
}
