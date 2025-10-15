using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SaleManagement.Entities
{
    [Table("inventory_transaction")]
    public class InventoryTransaction
    {
        [Key]
        [Column("transaction_id")]
        public int TransactionId { get; set; }

        [Column("transaction_date")]
        public DateTime TransactionDate { get; set; }

        [Required]
        [MaxLength(50)]
        [Column("type")]
        public string Type { get; set; } // "IN" or "OUT"

        [Column("product_id")]
        public int ProductId { get; set; }

        [Column("warehouse_id")]
        public int WarehouseId { get; set; }

        [Column("quantity")]
        public int Quantity { get; set; }

        [MaxLength(50)]
        [Column("reference_type")]
        public string ReferenceType { get; set; } // "PO" or "SO"

        [Column("reference_id")]
        public int ReferenceId { get; set; }

        // Navigation properties
        [ForeignKey("ProductId")]
        public virtual Product Product { get; set; }

        [ForeignKey("WarehouseId")]
        public virtual Warehouse Warehouse { get; set; }
    }
}
