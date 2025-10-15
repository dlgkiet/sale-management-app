using SaleManagement.DAL;
using SaleManagement.Entities;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace SaleManagement.BLL
{
    public class PurchaseOrderDetailService : BaseService<PurchaseOrderDetail>, IPurchaseOrderDetailService
    {
        private readonly IPurchaseOrderDetailRepository _purchaseOrderDetailRepository;

        public PurchaseOrderDetailService(IPurchaseOrderDetailRepository purchaseOrderDetailRepository)
            : base(purchaseOrderDetailRepository)
        {
            _purchaseOrderDetailRepository = purchaseOrderDetailRepository;
        }

        public async Task<IEnumerable<PurchaseOrderDetail>> GetByOrderIdAsync(int poId)
        {
            var list = await _purchaseOrderDetailRepository.GetAllAsync();
            return list.Where(d => d.PoId == poId);
        }
    }
}
