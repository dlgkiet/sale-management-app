import type { useRef, Key } from "react";
import type Dialog from "@ui5/webcomponents/dist/Dialog";
import type Input from "@ui5/webcomponents/dist/Input";
import type Text from "@ui5/webcomponents/dist/Text";
import type TextArea from "@ui5/webcomponents/dist/TextArea";
import type DatePicker from "@ui5/webcomponents/dist/DatePicker";
import type Select from "@ui5/webcomponents/dist/Select";
import type Panel from "@ui5/webcomponents/dist/Panel";

import type Avatar from "@ui5/webcomponents/dist/Avatar.js";
import type Switch from "@ui5/webcomponents/dist/Switch.js";
import type Label from "@ui5/webcomponents/dist/Label.js";

import type Tab from "@ui5/webcomponents/dist/Tab";
import type TabContainer from "@ui5/webcomponents/dist/TabContainer";
import type TabSeparator from "@ui5/webcomponents/dist/TabSeparator";
import type Button from "@ui5/webcomponents/dist/Button";
import type Popover from "@ui5/webcomponents/dist/Popover";
import type Title from "@ui5/webcomponents/dist/Title";
import type List from "@ui5/webcomponents/dist/List";
import type ListItemCustom from "@ui5/webcomponents/dist/ListItemCustom";
import type Link from "@ui5/webcomponents/dist/Link";
import type StandardListItem from "@ui5/webcomponents/dist/ListItemStandard";
import type ShellBar from "@ui5/webcomponents-fiori/dist/ShellBar";
import type ShellBarItem from "@ui5/webcomponents-fiori/dist/ShellBarItem";
import type Icon from "@ui5/webcomponents/dist/Icon";
import SideNavigation from "@ui5/webcomponents-fiori/dist/SideNavigation";
import SideNavigationItem from "@ui5/webcomponents-fiori/dist/SideNavigationItem";
import SideNavigationSubItem from "@ui5/webcomponents-fiori/dist/SideNavigationSubItem";
import Option from "@ui5/webcomponents/dist/Option";
import Table from "@ui5/webcomponents/dist/Table";
import TableRow from "@ui5/webcomponents/dist/TableRow";
import TableCell from "@ui5/webcomponents/dist/TableCell";
import TableHeaderCell from "@ui5/webcomponents/dist/TableHeaderCell";
import TableHeaderRow from "@ui5/webcomponents/dist/TableHeaderRow";
import MessageStrip from "@ui5/webcomponents/dist/MessageStrip";
import CheckBox from "@ui5/webcomponents/dist/CheckBox";
import Toolbar from "@ui5/webcomponents/dist/Toolbar";
import ToolbarButton from "@ui5/webcomponents/dist/ToolbarButton";

type CamelToKebab<S extends string> = S extends `${infer T}${infer U}`
  ? `${T extends Lowercase<T> ? "" : "-"}${Lowercase<T>}${CamelToKebab<U>}`
  : S;

type CamelCaseToKebabCase<T> = {
  [K in keyof T as CamelToKebab<Extract<K, string>>]: T[K];
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type CustomElement<T> = Partial<CustomElementAttrs<T> & { children: any }>;
type CustomElementAttrs<T> = CamelCaseToKebabCase<T> & {
  key: Key;
  ref: ReturnType<typeof useRef<T>>;
  class: string;
};

declare global {
  namespace JSX {
    interface IntrinsicElements {
      ["ui5-tab"]: CustomElement<Tab>;
      ["ui5-tabcontainer"]: CustomElement<TabContainer>;
      ["ui5-tab-separator"]: CustomElement<TabSeparator>;
      ["ui5-button"]: CustomElement<Button>;
      ["ui5-title"]: CustomElement<Title>;
      ["ui5-label"]: CustomElement<Label>;
      ["ui5-dialog"]: CustomElement<Dialog>;
      ["ui5-list"]: CustomElement<List>;
      ["ui5-li"]: CustomElement<StandardListItem>;
      ["ui5-li-custom"]: CustomElement<ListItemCustom>;
      ["ui5-link"]: CustomElement<Link>;
      ["ui5-popover"]: CustomElement<Popover>;
      ["ui5-panel"]: CustomElement<Panel>;
      ["ui5-avatar"]: CustomElement<Avatar>;
      ["ui5-switch"]: CustomElement<Switch>;
      ["ui5-select"]: CustomElement<Select>;
      ["ui5-shellbar"]: CustomElement<ShellBar>;
      ["ui5-shellbar-item"]: CustomElement<ShellBarItem>;
      ["ui5-input"]: CustomElement<Input>;
      ["ui5-icon"]: CustomElement<Icon>;
      ["ui5-text"]: CustomElement<Text>;
      ["ui5-textarea"]: CustomElement<TextArea>;
      ["ui5-date-picker"]: CustomElement<DatePicker>;
      ["ui5-side-navigation"]: CustomElement<SideNavigation>;
      ["ui5-side-navigation-item"]: CustomElement<SideNavigationItem>;
      ["ui5-side-navigation-sub-item"]: CustomElement<SideNavigationSubItem>;
      ["ui5-option"]: CustomElement<Option>;
      ["ui5-table"]: CustomElement<Table>;
      ["ui5-table-row"]: CustomElement<TableRow>;
      ["ui5-table-cell"]: CustomElement<TableCell>;
      ["ui5-table-header-cell"]: CustomElement<TableHeaderCell>;
      ["ui5-table-header-row"]: CustomElement<TableHeaderRow>;
      ["ui5-message-strip"]: CustomElement<MessageStrip>;
      ["ui5-checkbox"]: CustomElement<CheckBox>;
      ["ui5-toolbar"]: CustomElement<Toolbar>;
      ["ui5-toolbar-button"]: CustomElement<ToolbarButton>;
    }
  }
}

type TodoItem = {
  id: number;
  text: string;
  deadline: string;
  done: boolean;
};

type EditingTodoItem = Omit<TodoItem, "done">;

export type { TodoItem, EditingTodoItem };

export interface Supplier {
  supplier_id: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  status: number;
}

export interface SaleOrderDetail {
  so_detail_id: number;
  so_id: number;
  product_id: number;
  quantity: number;
  unit_price: number;
}

export interface SaleOrder {
  so_id: number;
  so_date: string;
  status: number;
  total_amount: number;
  customerId: number;
  details: SaleOrderDetail[];
}

export interface Customer {
  customerId: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  status: boolean;
}

export interface OrderStatus {
  status_id: number;
  status_name: string;
}

export interface Product {
  product_id: number;
  name: string;
  category: string;
  price: number;
  unit: string;
}

export interface DialogProps {
  open: boolean;
  onClose: () => void;
}

export interface PurchaseOrderDetail {
  po_detail_id: number;
  po_id: number;
  product_id: number;
  quantity: number;
  unit_price: number;
}

export interface PurchaseOrder {
  po_id: number;
  po_date: string;
  status: number;
  total_amount: number;
  supplier_id: number;
  details: PurchaseOrderDetail[];
}

export interface Warehouse {
  warehouse_id: number;
  name: string;
  location: string;
}

export interface InventoryTransaction {
  transaction_id: number;
  transaction_date: string; // ISO date string
  type: "Nhập kho" | "Xuất kho" | "Điều chỉnh";
  product_id: number;
  warehouse_id: number;
  quantity: number;
  reference_type: string; // "SO", "PO", "ADJ", ...
  reference_id: number;
  note?: string;
}
