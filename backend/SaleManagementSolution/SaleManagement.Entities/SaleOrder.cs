using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SaleManagement.Entities
{
    [Table("sale_order")]
    public class SaleOrder
    {
        [Key]
        [Column("so_id")]
        public int SoId { get; set; }

        [Column("so_date")]
        public DateTime SoDate { get; set; }

        [Column("status")]
        public byte Status { get; set; }

        [Column("total_amount")]
        public decimal TotalAmount { get; set; }

        [Column("customer_id")]
        public int CustomerId { get; set; }

        [Column("user_id")]
        public int? UserId { get; set; }

        // Navigation properties
        [ForeignKey("CustomerId")]
        public virtual Customer Customer { get; set; }

        [ForeignKey("Status")]
        public virtual OrderStatus OrderStatus { get; set; }

        public virtual ICollection<SaleOrderDetail> SaleOrderDetails { get; set; }
    }
}
