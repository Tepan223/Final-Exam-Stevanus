"use client";

import { Layout, Menu } from "antd";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContext } from "react";
import {
  ShoppingOutlined,
  BarChartOutlined,
} from "@ant-design/icons";

import { AppContext } from "../providers/AppContextProvider";

const { Sider } = Layout;

export default function Sidebar() {
  const { theme } = useContext(AppContext);
  const pathname = usePathname();
  const isDark = theme === "dark";

  const activeKey =
    pathname.startsWith("/products")
      ? "products"
      : pathname.startsWith("/dashboard")
      ? "dashboard"
      : "dashboard";

  const menuItems = [
    {
      key: "dashboard",
      icon: <BarChartOutlined />,
      label: <Link href="/dashboard">Dashboard</Link>,
    },
    {
      key: "products",
      icon: <ShoppingOutlined />,
      label: <Link href="/products">Products</Link>,
    },
    
  ];

  return (
    <Sider
      collapsible
      width={230}
      theme={isDark ? "dark" : "light"}
      style={{
        background: isDark ? "#141414" : "#ffffff",
        borderRight: isDark ? "1px solid #303030" : "1px solid #e6e6e6",
        transition: "0.3s ease",
      }}
    >
      <div
        style={{
          color: isDark ? "#fff" : "#000",
          padding: "24px 16px",
          fontSize: 22,
          fontWeight: 600,
          textAlign: "center",
          borderBottom: isDark ? "1px solid #303030" : "1px solid #e6e6e6",
          userSelect: "none",
          fontWeight: "bold",
        }}
      >
        My App
      </div>

      <Menu
        theme={isDark ? "dark" : "light"}
        mode="inline"
        items={menuItems}
        selectedKeys={[activeKey]}
        style={{
          background: "transparent",
          paddingTop: 10,
        }}
      />
    </Sider>
  );
}
