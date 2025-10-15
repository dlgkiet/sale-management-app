using SaleManagement.DAL;
using SaleManagement.Entities;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace SaleManagement.BLL
{
    public class WarehouseService : BaseService<Warehouse>, IWarehouseService
    {
        private readonly IWarehouseRepository _warehouseRepository;

        public WarehouseService(IWarehouseRepository warehouseRepository)
            : base(warehouseRepository)
        {
            _warehouseRepository = warehouseRepository;
        }

        public async Task<IEnumerable<Warehouse>> GetByLocationAsync(string location)
        {
            var warehouses = await _warehouseRepository.GetAllAsync();
            return warehouses.Where(w => w.Location.Contains(location));
        }
    }
}
