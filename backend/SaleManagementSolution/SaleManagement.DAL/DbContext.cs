using Microsoft.EntityFrameworkCore;
using SaleManagement.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SaleManagement.DAL
{
    public class SaleManagementDbContext : DbContext
    {
        public SaleManagementDbContext(DbContextOptions<SaleManagementDbContext> options)
            : base(options)
        {
        }

        // DbSets
        public DbSet<Supplier> Suppliers { get; set; }
        public DbSet<Customer> Customers { get; set; }
        public DbSet<Product> Products { get; set; }
        public DbSet<Warehouse> Warehouses { get; set; }
        //public DbSet<User> Users { get; set; }
        public DbSet<OrderStatus> OrderStatuses { get; set; }
        public DbSet<PurchaseOrder> PurchaseOrders { get; set; }
        public DbSet<PurchaseOrderDetail> PurchaseOrderDetails { get; set; }
        public DbSet<SaleOrder> SaleOrders { get; set; }
        public DbSet<SaleOrderDetail> SaleOrderDetails { get; set; }
        public DbSet<InventoryTransaction> InventoryTransactions { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure relationships

            // Supplier -> PurchaseOrders (1-to-many)
            modelBuilder.Entity<Supplier>()
                .HasMany(s => s.PurchaseOrders)
                .WithOne(po => po.Supplier)
                .HasForeignKey(po => po.SupplierId)
                .OnDelete(DeleteBehavior.Restrict);

            // Customer -> SaleOrders (1-to-many)
            modelBuilder.Entity<Customer>()
                .HasMany(c => c.SaleOrders)
                .WithOne(so => so.Customer)
                .HasForeignKey(so => so.CustomerId)
                .OnDelete(DeleteBehavior.Restrict);

            // PurchaseOrder -> PurchaseOrderDetails (1-to-many)
            modelBuilder.Entity<PurchaseOrder>()
                .HasMany(po => po.PurchaseOrderDetails)
                .WithOne(pod => pod.PurchaseOrder)
                .HasForeignKey(pod => pod.PoId)
                .OnDelete(DeleteBehavior.Cascade);

            // SaleOrder -> SaleOrderDetails (1-to-many)
            modelBuilder.Entity<SaleOrder>()
                .HasMany(so => so.SaleOrderDetails)
                .WithOne(sod => sod.SaleOrder)
                .HasForeignKey(sod => sod.SoId)
                .OnDelete(DeleteBehavior.Cascade);

            // Product -> PurchaseOrderDetails (1-to-many)
            modelBuilder.Entity<Product>()
                .HasMany(p => p.PurchaseOrderDetails)
                .WithOne(pod => pod.Product)
                .HasForeignKey(pod => pod.ProductId)
                .OnDelete(DeleteBehavior.Restrict);

            // Product -> SaleOrderDetails (1-to-many)
            modelBuilder.Entity<Product>()
                .HasMany(p => p.SaleOrderDetails)
                .WithOne(sod => sod.Product)
                .HasForeignKey(sod => sod.ProductId)
                .OnDelete(DeleteBehavior.Restrict);

            // Product -> InventoryTransactions (1-to-many)
            modelBuilder.Entity<Product>()
                .HasMany(p => p.InventoryTransactions)
                .WithOne(it => it.Product)
                .HasForeignKey(it => it.ProductId)
                .OnDelete(DeleteBehavior.Restrict);

            // Warehouse -> InventoryTransactions (1-to-many)
            modelBuilder.Entity<Warehouse>()
                .HasMany(w => w.InventoryTransactions)
                .WithOne(it => it.Warehouse)
                .HasForeignKey(it => it.WarehouseId)
                .OnDelete(DeleteBehavior.Restrict);

            //// User -> PurchaseOrders (1-to-many)
            //modelBuilder.Entity<User>()
            //    .HasMany(u => u.PurchaseOrders)
            //    .WithOne(po => po.User)
            //    .HasForeignKey(po => po.UserId)
            //    .OnDelete(DeleteBehavior.SetNull);

            //// User -> SaleOrders (1-to-many)
            //modelBuilder.Entity<User>()
            //    .HasMany(u => u.SaleOrders)
            //    .WithOne(so => so.User)
            //    .HasForeignKey(so => so.UserId)
            //    .OnDelete(DeleteBehavior.SetNull);

            // OrderStatus -> PurchaseOrders (1-to-many)
            modelBuilder.Entity<OrderStatus>()
                .HasMany(os => os.PurchaseOrders)
                .WithOne(po => po.OrderStatus)
                .HasForeignKey(po => po.Status)
                .OnDelete(DeleteBehavior.Restrict);

            // OrderStatus -> SaleOrders (1-to-many)
            modelBuilder.Entity<OrderStatus>()
                .HasMany(os => os.SaleOrders)
                .WithOne(so => so.OrderStatus)
                .HasForeignKey(so => so.Status)
                .OnDelete(DeleteBehavior.Restrict);

            // Seed initial data for OrderStatus
            modelBuilder.Entity<OrderStatus>().HasData(
                new OrderStatus { StatusId = 1, StatusName = "Pending" },
                new OrderStatus { StatusId = 2, StatusName = "Confirmed" },
                new OrderStatus { StatusId = 3, StatusName = "Processing" },
                new OrderStatus { StatusId = 4, StatusName = "Shipped" },
                new OrderStatus { StatusId = 5, StatusName = "Delivered" },
                new OrderStatus { StatusId = 6, StatusName = "Cancelled" }
            );

            // Configure decimal precision
            modelBuilder.Entity<Product>()
                .Property(p => p.Price)
                .HasPrecision(18, 2);

            modelBuilder.Entity<PurchaseOrder>()
                .Property(po => po.TotalAmount)
                .HasPrecision(18, 2);

            modelBuilder.Entity<PurchaseOrderDetail>()
                .Property(pod => pod.UnitPrice)
                .HasPrecision(18, 2);

            modelBuilder.Entity<SaleOrder>()
                .Property(so => so.TotalAmount)
                .HasPrecision(18, 2);

            modelBuilder.Entity<SaleOrderDetail>()
                .Property(sod => sod.UnitPrice)
                .HasPrecision(18, 2);
        }
    }
}
