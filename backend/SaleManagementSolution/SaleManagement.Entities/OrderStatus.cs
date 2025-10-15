using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SaleManagement.Entities
{
    [Table("order_status")]
    public class OrderStatus
    {
        [Key]
        [Column("status_id")]
        public byte StatusId { get; set; }

        [Required]
        [MaxLength(50)]
        [Column("status_name")]
        public string StatusName { get; set; }

        // Navigation properties
        public virtual ICollection<PurchaseOrder> PurchaseOrders { get; set; }
        public virtual ICollection<SaleOrder> SaleOrders { get; set; }
    }
}
