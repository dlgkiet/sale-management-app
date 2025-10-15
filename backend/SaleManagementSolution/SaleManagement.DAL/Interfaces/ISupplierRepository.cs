using SaleManagement.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SaleManagement.DAL
{
    public interface ISupplierRepository : IBaseRepository<Supplier>
    {
        // Có thể thêm hàm đặc thù cho Supplier, nếu cần
    }
}
