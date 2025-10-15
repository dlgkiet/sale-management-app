namespace SaleManagement.BLL
{
    public class OrderStatusDto
    {
        public byte StatusId { get; set; }
        public string StatusName { get; set; } = string.Empty;
    }

    public class OrderStatusCreateDto
    {
        public string StatusName { get; set; } = string.Empty;
    }

    public class OrderStatusUpdateDto
    {
        public byte StatusId { get; set; }
        public string StatusName { get; set; } = string.Empty;
    }
}
