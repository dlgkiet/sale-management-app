using SaleManagement.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SaleManagement.DAL
{
    public class PurchaseOrderDetailRepository : BaseRepository<PurchaseOrderDetail>, IPurchaseOrderDetailRepository
    {
        public PurchaseOrderDetailRepository(SaleManagementDbContext context) : base(context)
        {
        }
    }
}
