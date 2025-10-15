namespace SaleManagement.BLL
{
    public class PurchaseOrderDto
    {
        public int PoId { get; set; }
        public DateTime PoDate { get; set; }
        public byte Status { get; set; }
        public decimal TotalAmount { get; set; }
        public int SupplierId { get; set; }
    }

    public class PurchaseOrderCreateDto
    {
        public DateTime PoDate { get; set; }
        public byte Status { get; set; }
        public decimal TotalAmount { get; set; }
        public int SupplierId { get; set; }
    }

    public class PurchaseOrderUpdateDto
    {
        public int PoId { get; set; }
        public DateTime PoDate { get; set; }
        public byte Status { get; set; }
        public decimal TotalAmount { get; set; }
        public int SupplierId { get; set; }
    }
}
