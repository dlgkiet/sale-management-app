using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SaleManagement.Entities
{
    [Table("warehouse")]
    public class Warehouse
    {
        [Key]
        [Column("warehouse_id")]
        public int WarehouseId { get; set; }

        [Required]
        [MaxLength(200)]
        [Column("name")]
        public string Name { get; set; }

        [MaxLength(500)]
        [Column("location")]
        public string Location { get; set; }

        // Navigation property
        public virtual ICollection<InventoryTransaction> InventoryTransactions { get; set; }
    }
}
