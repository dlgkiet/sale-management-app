namespace SaleManagement.BLL
{
    public class PurchaseOrderDetailDto
    {
        public int PoDetailId { get; set; }
        public int PoId { get; set; }
        public int ProductId { get; set; }
        public int Quantity { get; set; }
        public decimal UnitPrice { get; set; }
    }

    public class PurchaseOrderDetailCreateDto
    {
        public int PoId { get; set; }
        public int ProductId { get; set; }
        public int Quantity { get; set; }
        public decimal UnitPrice { get; set; }
    }

    public class PurchaseOrderDetailUpdateDto
    {
        public int PoDetailId { get; set; }
        public int PoId { get; set; }
        public int ProductId { get; set; }
        public int Quantity { get; set; }
        public decimal UnitPrice { get; set; }
    }
}
