using SaleManagement.DAL;
using SaleManagement.Entities;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace SaleManagement.BLL
{
    public class SaleOrderService : BaseService<SaleOrder>, ISaleOrderService
    {
        private readonly ISaleOrderRepository _saleOrderRepository;

        public SaleOrderService(ISaleOrderRepository saleOrderRepository)
            : base(saleOrderRepository)
        {
            _saleOrderRepository = saleOrderRepository;
        }

        public async Task<IEnumerable<SaleOrder>> GetByCustomerIdAsync(int customerId)
        {
            var orders = await _saleOrderRepository.GetAllAsync();
            return orders.Where(o => o.CustomerId == customerId);
        }
    }
}
