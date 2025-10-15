using Microsoft.EntityFrameworkCore;
using SaleManagement.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SaleManagement.DAL
{
    public class InventoryTransactionRepository : BaseRepository<InventoryTransaction>, IInventoryTransactionRepository
    {
        public InventoryTransactionRepository(SaleManagementDbContext context) : base(context)
        {
        }

        public async Task<List<InventoryTransaction>> GetByProductAsync(int productId)
        {
            return await _context.InventoryTransactions
                .Where(t => t.ProductId == productId)
                .Include(t => t.Warehouse)
                .ToListAsync();
        }
    }
}
