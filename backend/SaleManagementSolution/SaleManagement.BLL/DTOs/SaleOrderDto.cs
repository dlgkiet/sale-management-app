namespace SaleManagement.BLL
{
    public class SaleOrderDto
    {
        public int SoId { get; set; }
        public DateTime SoDate { get; set; }
        public byte Status { get; set; }
        public decimal TotalAmount { get; set; }
        public int CustomerId { get; set; }
    }

    public class SaleOrderCreateDto
    {
        public DateTime SoDate { get; set; }
        public byte Status { get; set; }
        public decimal TotalAmount { get; set; }
        public int CustomerId { get; set; }
    }

    public class SaleOrderUpdateDto
    {
        public int SoId { get; set; }
        public DateTime SoDate { get; set; }
        public byte Status { get; set; }
        public decimal TotalAmount { get; set; }
        public int CustomerId { get; set; }
    }
}
