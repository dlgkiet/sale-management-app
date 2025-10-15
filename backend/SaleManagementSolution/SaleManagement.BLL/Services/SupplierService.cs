using SaleManagement.DAL;
using SaleManagement.Entities;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace SaleManagement.BLL
{
    public class SupplierService : BaseService<Supplier>, ISupplierService
    {
        private readonly ISupplierRepository _supplierRepository;

        public SupplierService(ISupplierRepository supplierRepository)
            : base(supplierRepository)
        {
            _supplierRepository = supplierRepository;
        }

        public async Task<IEnumerable<Supplier>> GetActiveSuppliersAsync()
        {
            var allSuppliers = await _supplierRepository.GetAllAsync();
            return allSuppliers.Where(s => s.Status);
        }
    }
}
