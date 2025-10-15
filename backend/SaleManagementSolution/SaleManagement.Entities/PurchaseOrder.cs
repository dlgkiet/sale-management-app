using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SaleManagement.Entities
{
    [Table("purchase_order")]
    public class PurchaseOrder
    {
        [Key]
        [Column("po_id")]
        public int PoId { get; set; }

        [Column("po_date")]
        public DateTime PoDate { get; set; }

        [Column("status")]
        public byte Status { get; set; }

        [Column("total_amount")]
        public decimal TotalAmount { get; set; }

        [Column("supplier_id")]
        public int SupplierId { get; set; }

        [Column("user_id")]
        public int? UserId { get; set; }

        // Navigation properties
        [ForeignKey("SupplierId")]
        public virtual Supplier Supplier { get; set; }

        [ForeignKey("Status")]
        public virtual OrderStatus OrderStatus { get; set; }

        public virtual ICollection<PurchaseOrderDetail> PurchaseOrderDetails { get; set; }
    }
}
