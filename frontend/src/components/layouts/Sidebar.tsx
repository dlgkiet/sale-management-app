import "@ui5/webcomponents-fiori/dist/SideNavigation.js";
import "@ui5/webcomponents-fiori/dist/SideNavigationItem.js";
import "@ui5/webcomponents-fiori/dist/SideNavigationSubItem.js";
import "@ui5/webcomponents/dist/Title.js";

// icons
import "@ui5/webcomponents-icons/dist/supplier.js";
import "@ui5/webcomponents-icons/dist/order-status.js";
import "@ui5/webcomponents-icons/dist/sales-order.js";
import "@ui5/webcomponents-icons/dist/product.js";
import "@ui5/webcomponents-icons/dist/customer.js";
import "@ui5/webcomponents-icons/dist/inventory.js";
import "@ui5/webcomponents-icons/dist/settings.js";
import "@ui5/webcomponents-icons/dist/history.js";
import "@ui5/webcomponents-icons/dist/edit.js";
import "@ui5/webcomponents-icons/dist/alphabetical-order.js";

import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

interface SidebarItem {
  key: string;
  text: string;
  icon: string;
  href?: string;
  children?: SidebarItem[];
}

const sidebarItems: SidebarItem[] = [
  { key: "products", text: "Sản phẩm", icon: "product", href: "/products" },
  {
    key: "customers",
    text: "Khách hàng",
    icon: "customer",
    href: "/customers",
  },
  {
    key: "suppliers",
    text: "Nhà cung cấp",
    icon: "supplier",
    href: "/suppliers",
  },
  {
    key: "sale-orders",
    text: "Đơn bán hàng",
    icon: "sales-order",
    href: "/sale-orders",
  },
  {
    key: "purchase-orders",
    text: "Đơn mua hàng",
    icon: "order-status",
    href: "/purchase-orders",
  },
  {
    key: "warehouse",
    text: "Kho hàng",
    icon: "inventory",
    href: "/warehouse",
  },
  { key: "settings", text: "Cài đặt", icon: "settings", href: "/settings" },
];

export const Sidebar = () => {
  const sideNavRef = useRef<any>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const [language, setLanguage] = useState("en");

  // cập nhật selected item theo route hiện tại
  useEffect(() => {
    const items = sideNavRef.current.querySelectorAll(
      "ui5-side-navigation-item, ui5-side-navigation-sub-item"
    );
    items.forEach((item: any) => {
      if (item.getAttribute("data-key") === location.pathname) {
        item.setAttribute("selected", "");
      } else {
        item.removeAttribute("selected");
      }
    });
  }, [location]);

  // gắn listener cho sự kiện selection-change
  useEffect(() => {
    const sideNav = sideNavRef.current;
    if (!sideNav) return;

    const handleSelectionChange = (e: any) => {
      const item = e.detail.item;
      const href = item.getAttribute("data-key");
      if (href) {
        navigate(href);
      }
    };

    sideNav.addEventListener("selection-change", handleSelectionChange);
    return () => {
      sideNav.removeEventListener("selection-change", handleSelectionChange);
    };
  }, [navigate]);

  return (
    <ui5-side-navigation ref={sideNavRef}>
      <div slot="header" style={{ padding: "1rem" }}>
        <ui5-title level="H4">Sales Manager</ui5-title>
        <p style={{ fontSize: "0.875rem", color: "gray" }}>SAP Fiori Style</p>
      </div>

      {sidebarItems.map((item) =>
        item.children ? (
          <ui5-side-navigation-item
            key={item.key}
            text={item.text}
            icon={item.icon}
          >
            {item.children.map((child) => (
              <ui5-side-navigation-sub-item
                key={child.key}
                data-key={child.href}
                text={child.text}
              ></ui5-side-navigation-sub-item>
            ))}
          </ui5-side-navigation-item>
        ) : (
          <ui5-side-navigation-item
            key={item.key}
            data-key={item.href}
            text={item.text}
            icon={item.icon}
          ></ui5-side-navigation-item>
        )
      )}

      {/* Fixed items */}
      <ui5-side-navigation-item
        slot="fixedItems"
        text="Edit Profile"
        icon="edit"
        data-key="/profile"
      ></ui5-side-navigation-item>
    </ui5-side-navigation>
  );
};
