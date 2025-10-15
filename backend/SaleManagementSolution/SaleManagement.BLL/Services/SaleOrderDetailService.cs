using SaleManagement.DAL;
using SaleManagement.Entities;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace SaleManagement.BLL
{
    public class SaleOrderDetailService : BaseService<SaleOrderDetail>, ISaleOrderDetailService
    {
        private readonly ISaleOrderDetailRepository _saleOrderDetailRepository;

        public SaleOrderDetailService(ISaleOrderDetailRepository saleOrderDetailRepository)
            : base(saleOrderDetailRepository)
        {
            _saleOrderDetailRepository = saleOrderDetailRepository;
        }

        public async Task<IEnumerable<SaleOrderDetail>> GetByOrderIdAsync(int soId)
        {
            var list = await _saleOrderDetailRepository.GetAllAsync();
            return list.Where(d => d.SoId == soId);
        }
    }
}
