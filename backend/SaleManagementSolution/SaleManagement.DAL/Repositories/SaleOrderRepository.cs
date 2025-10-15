using Microsoft.EntityFrameworkCore;
using SaleManagement.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SaleManagement.DAL
{
    public class SaleOrderRepository : BaseRepository<SaleOrder>, ISaleOrderRepository
    {
        public SaleOrderRepository(SaleManagementDbContext context) : base(context)
        {
        }

        public async Task<SaleOrder?> GetWithDetailsAsync(int id)
        {
            return await _context.SaleOrders
                .Include(so => so.Customer)
                .Include(so => so.SaleOrderDetails)
                .ThenInclude(d => d.Product)
                .FirstOrDefaultAsync(so => so.SoId == id);
        }
    }
}
