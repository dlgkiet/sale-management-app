namespace SaleManagement.BLL
{
    public class WarehouseDto
    {
        public int WarehouseId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
    }

    public class WarehouseCreateDto
    {
        public string Name { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
    }

    public class WarehouseUpdateDto
    {
        public int WarehouseId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
    }
}
