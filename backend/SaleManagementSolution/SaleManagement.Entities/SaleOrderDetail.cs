using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SaleManagement.Entities
{
    [Table("sale_order_detail")]
    public class SaleOrderDetail
    {
        [Key]
        [Column("so_detail_id")]
        public int SoDetailId { get; set; }

        [Column("so_id")]
        public int SoId { get; set; }

        [Column("product_id")]
        public int ProductId { get; set; }

        [Column("quantity")]
        public int Quantity { get; set; }

        [Column("unit_price")]
        public decimal UnitPrice { get; set; }

        // Navigation properties
        [ForeignKey("SoId")]
        public virtual SaleOrder SaleOrder { get; set; }

        [ForeignKey("ProductId")]
        public virtual Product Product { get; set; }
    }
}
