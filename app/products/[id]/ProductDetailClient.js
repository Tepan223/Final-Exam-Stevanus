"use client";

import { Card, Tag, Divider, Button } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { AppContext } from "../../providers/AppContextProvider";
import { useContext } from "react";

export default function ProductDetailClient({ product }) {
  const { theme } = useContext(AppContext);
  const isDark = theme === "dark";

  if (!product)
    return <p style={{ padding: 20 }}>Product not found</p>;

  return (
    <div
      style={{
        maxWidth: 900,
        margin: "40px auto",
        padding: 20,
        minHeight: "100vh",
        background: isDark ? "#000" : "#f5f5f5",
        color: isDark ? "#fff" : "#000",
      }}
    >
      <Button
        type="default"
        href="/products"
        icon={<ArrowLeftOutlined />}
        style={{
          marginBottom: 20,
          background: isDark ? "#1e1e1e" : "#fff",
          color: isDark ? "#fff" : "#000",
          borderColor: isDark ? "#333" : "#ccc",
        }}
      >
        Back to Products
      </Button>

      <Card
        style={{
          borderRadius: 12,
          padding: 20,
          background: isDark ? "#141414" : "#fff",
          border: isDark ? "1px solid #2a2a2a" : "1px solid #eee",
          color: isDark ? "#fff" : "#000",
        }}
      >
        <div style={{ display: "flex", gap: 30, flexWrap: "wrap" }}>
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: 350,
              borderRadius: 12,
              objectFit: "cover",
              boxShadow: isDark
                ? "0px 4px 12px rgba(255,255,255,0.08)"
                : "0px 4px 12px rgba(0,0,0,0.1)",
            }}
          />

          <div style={{ flex: 1, minWidth: 260 }}>
            <h1>{product.name}</h1>

            <Tag
              color={isDark ? "geekblue" : "blue"}
              style={{
                fontSize: 14,
                padding: "4px 10px",
                border: "none",
                background: isDark ? "#1b3f6b" : undefined,
              }}
            >
              {product.category}
            </Tag>

            <p
              style={{
                marginTop: 20,
                fontSize: 26,
                fontWeight: "bold",
                color: isDark ? "#ff825c" : "#d4380d",
              }}
            >
              Rp {product.price.toLocaleString("id-ID")}
            </p>

            <Tag
              color={product.stock === 0 ? "red" : "green"}
              style={{
                marginTop: 10,
                padding: "4px 10px",
                fontSize: 14,
                border: "none",
              }}
            >
              {product.stock === 0 ? "Out of Stock" : `Stock: ${product.stock}`}
            </Tag>

            <Divider style={{ borderColor: isDark ? "#333" : "#ddd" }} />

            <h3>Description</h3>
            <p
              style={{
                fontSize: 15,
                lineHeight: 1.6,
                color: isDark ? "#ddd" : "#444",
              }}
            >
              {product.description}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
