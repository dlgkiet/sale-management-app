namespace SaleManagement.BLL
{
    public class SaleOrderDetailDto
    {
        public int SoDetailId { get; set; }
        public int SoId { get; set; }
        public int ProductId { get; set; }
        public int Quantity { get; set; }
        public decimal UnitPrice { get; set; }
    }

    public class SaleOrderDetailCreateDto
    {
        public int SoId { get; set; }
        public int ProductId { get; set; }
        public int Quantity { get; set; }
        public decimal UnitPrice { get; set; }
    }

    public class SaleOrderDetailUpdateDto
    {
        public int SoDetailId { get; set; }
        public int SoId { get; set; }
        public int ProductId { get; set; }
        public int Quantity { get; set; }
        public decimal UnitPrice { get; set; }
    }
}
