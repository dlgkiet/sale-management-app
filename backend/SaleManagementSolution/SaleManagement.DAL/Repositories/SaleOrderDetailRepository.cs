using SaleManagement.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SaleManagement.DAL
{
    public class SaleOrderDetailRepository : BaseRepository<SaleOrderDetail>, ISaleOrderDetailRepository
    {
        public SaleOrderDetailRepository(SaleManagementDbContext context) : base(context)
        {
        }
    }
}
