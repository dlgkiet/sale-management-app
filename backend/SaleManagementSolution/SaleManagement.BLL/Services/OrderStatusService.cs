using SaleManagement.DAL;
using SaleManagement.Entities;
using System.Linq;
using System.Threading.Tasks;

namespace SaleManagement.BLL
{
    public class OrderStatusService : BaseService<OrderStatus>, IOrderStatusService
    {
        private readonly IOrderStatusRepository _orderStatusRepository;

        public OrderStatusService(IOrderStatusRepository orderStatusRepository)
            : base(orderStatusRepository)
        {
            _orderStatusRepository = orderStatusRepository;
        }

        public async Task<OrderStatus?> GetByNameAsync(string name)
        {
            var list = await _orderStatusRepository.GetAllAsync();
            return list.FirstOrDefault(s => s.StatusName == name);
        }
    }
}
