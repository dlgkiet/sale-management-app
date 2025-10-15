using SaleManagement.DAL;
using SaleManagement.Entities;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace SaleManagement.BLL
{
    public class CustomerService : BaseService<Customer>, ICustomerService
    {
        private readonly ICustomerRepository _customerRepository;

        public CustomerService(ICustomerRepository customerRepository)
            : base(customerRepository)
        {
            _customerRepository = customerRepository;
        }

        public async Task<IEnumerable<Customer>> GetActiveCustomersAsync()
        {
            var customers = await _customerRepository.GetAllAsync();
            return customers.Where(c => c.Status);
        }
    }
}
