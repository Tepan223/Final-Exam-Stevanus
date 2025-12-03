"use client";

import {
  Table,
  Input,
  Button,
  Space,
  Popconfirm,
  Skeleton,
  Tag,
  notification,
} from "antd";

import {
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  ReloadOutlined,
  PlusOutlined,
} from "@ant-design/icons";

import Link from "next/link";
import { useEffect, useState, useContext } from "react";
import ProductModal from "./ProductModal";
import { AppContext } from "../providers/AppContextProvider";

export default function ProductTable() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalData, setModalData] = useState(null);

  const { selectedCategory, setSelectedCategory, theme } = useContext(AppContext);
  const isDark = theme === "dark";

  const [searchText, setSearchText] = useState("");

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch("/products/api", { cache: "no-store" });
      const data = await res.json();

      const formatted = (Array.isArray(data) ? data : []).map((p) => ({
        ...p,
        name: p.name || "No Name",
        category:
          typeof p.category === "string" && p.category.trim() !== ""
            ? p.category
            : "Uncategorized",
        image:
          typeof p.image === "string" && p.image.trim() !== ""
            ? p.image
            : "https://placehold.co/150x150?text=No+Image",
        price: typeof p.price === "number" ? p.price : 0,
        stock: typeof p.stock === "number" ? p.stock : 0,
      }));

      setProducts(formatted);
    } catch {
      notification.error({
        title: "Load Failed",
        description: "Failed to load products.",
      });
      setProducts([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const deleteProduct = async (id) => {
    const product = products.find((p) => p.id === id);
    if (!product) {
      return notification.error({
        title: "Error",
        description: "Product not found",
      });
    }

    const payload = {
      ...product,
      is_active: false,
      updated_at: new Date().toISOString(),
    };

    try {
      const res = await fetch(`/products/api?id=${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          body: { data: payload },
        }),
      });

      if (!res.ok) {
        return notification.error({
          title: "Delete Failed",
          description: "Unable to delete product",
        });
      }

      notification.success({
        title: "Deleted",
        description: "Product has been deleted",
      });

      setProducts(products.filter((p) => p.id !== id));
    } catch {
      notification.error({
        title: "Network Error",
        description: "Cannot connect to server",
      });
    }
  };

  const filteredProducts = products.filter((p) => {
    const name = p.name.toLowerCase();
    const cat = p.category.toLowerCase();
    const s = searchText.toLowerCase();
    const selected = (selectedCategory || "").toLowerCase();

    return name.includes(s) && (selected ? cat.includes(selected) : true);
  });

  const columns = [
    {
      title: "Image",
      dataIndex: "image",
      align: "center",
      width: 110,
      render: (img) => (
        <img
          src={img}
          width={70}
          height={70}
          style={{ borderRadius: 10, objectFit: "cover" }}
        />
      ),
    },
    {
      title: "Name",
      dataIndex: "name",
      align: "center",
      render: (t) => <b style={{ color: isDark ? "#fff" : "#000" }}>{t}</b>,
    },
    {
      title: "Category",
      dataIndex: "category",
      align: "center",
      render: (c) => (
        <Tag
          color={isDark ? "geekblue" : "blue"}
          style={{
            border: "none",
            background: isDark ? "#102a44" : undefined,
            color: isDark ? "#9fc5ff" : undefined,
          }}
        >
          {c}
        </Tag>
      ),
    },
    {
      title: "Price",
      dataIndex: "price",
      align: "center",
      render: (p) => (
        <span style={{ color: isDark ? "#ff926b" : "#d4380d" }}>
          Rp {p.toLocaleString("id-ID")}
        </span>
      ),
    },
    {
      title: "Stock",
      dataIndex: "stock",
      align: "center",
      render: (s) => (
        <span
          style={{
            color: s === 0 ? "#ff4d4f" : "#52c41a",
            fontWeight: 600,
          }}
        >
          {s}
        </span>
      ),
    },
    {
      title: "Action",
      align: "center",
      render: (row) => (
        <Space>
          <Link href={`/products/${row.id}`}>
            <Button
              size="small"
              icon={<EyeOutlined />}
              style={{
                background: isDark ? "#1c1c1c" : "",
                color: isDark ? "#fff" : "",
                borderColor: isDark ? "#333" : "",
              }}
            >
              Detail
            </Button>
          </Link>

          <Button
            size="small"
            type={isDark ? "default" : "primary"}
            icon={<EditOutlined />}
            onClick={() => setModalData(row)}
            style={{
              background: isDark ? "#1677ff45" : undefined,
              color: isDark ? "#8ec7ff" : undefined,
              borderColor: isDark ? "#175ea6" : undefined,
            }}
          >
            Edit
          </Button>

          <Popconfirm
            title="Delete product?"
            onConfirm={() => deleteProduct(row.id)}
          >
            <Button
              size="small"
              danger
              icon={<DeleteOutlined />}
              style={{
                background: isDark ? "#4a0000" : undefined,
                borderColor: isDark ? "#660000" : undefined,
                color: isDark ? "#ffb3b3" : undefined,
              }}
            />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const renderSkeletonTable = () => {
    const rows = Array.from({ length: 8 });

    return (
      <div style={{ padding: 5 }}>
        <div
          style={{
            display: "flex",
            padding: "10px 16px",
            justifyContent: "space-between",
            background: isDark ? "#1b1b1b" : "#fafafa",
            borderRadius: 8,
            marginBottom: 6,
          }}
        >
          {["Image", "Name", "Category", "Price", "Stock", "Action"].map(
            (h, i) => (
              <Skeleton.Input
                key={i}
                active
                style={{
                  width: h.length * 12 + 20,
                  height: 18,
                  borderRadius: 6,
                }}
              />
            )
          )}
        </div>

        {rows.map((_, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              padding: "14px 16px",
              marginBottom: 8,
              background: isDark ? "#141414" : "#fff",
              borderRadius: 10,
              gap: 30,
              boxShadow: isDark
                ? "0px 0px 6px rgba(255,255,255,0.05)"
                : "0px 1px 4px rgba(0,0,0,0.08)",
            }}
          >
            <Skeleton.Image
              active
              style={{
                width: 70,
                height: 70,
                borderRadius: 10,
                marginRight: 20,
              }}
            />

            <Skeleton.Input active style={{ width: 160, height: 22 }} />

            <div
              style={{
                background: "#1677ff30",
                width: 110,
                height: 26,
                borderRadius: 6,
                marginLeft: 20,
              }}
            ></div>

            <Skeleton.Input active style={{ width: 100, height: 22 }} />

            <Skeleton.Input active style={{ width: 60, height: 22 }} />

            <Space style={{ marginLeft: "auto" }}>
              <Skeleton.Button active size="small" shape="round" />
              <Skeleton.Button active size="small" shape="round" />
              <Skeleton.Button active size="small" shape="round" />
            </Space>
          </div>
        ))}

        <div
          style={{
            marginTop: 18,
            display: "flex",
            justifyContent: "center",
            gap: 10,
          }}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              style={{
                width: 26,
                height: 26,
                borderRadius: 6,
                background: isDark ? "#202020" : "#eee",
              }}
            ></div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        padding: 20,
        minHeight: "100vh",
        background: isDark ? "#000" : "#f5f5f5",
        color: isDark ? "#fff" : "#000",
      }}
    >
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
        <Input.Search
          placeholder="Search product..."
          style={{
            width: 250,
            background: isDark ? "#111" : "#fff",
            color: isDark ? "#fff" : "#000",
          }}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <Input
          placeholder="Category filter"
          style={{
            width: 200,
            background: isDark ? "#111" : "#fff",
            color: isDark ? "#fff" : "#000",
          }}
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        />

        <Button
          icon={<ReloadOutlined />}
          onClick={loadProducts}
          style={{
            background: isDark ? "#1d1d1d" : "",
            color: isDark ? "#fff" : "",
            borderColor: isDark ? "#333" : "",
          }}
        >
          Refresh
        </Button>

        <Button
          icon={<PlusOutlined />}
          type={isDark ? "default" : "primary"}
          onClick={() => setModalData({})}
          style={{
            background: isDark ? "#1677ff45" : undefined,
            color: isDark ? "#8ec7ff" : undefined,
            borderColor: isDark ? "#175ea6" : undefined,
          }}
        >
          Add Product
        </Button>
      </div>

      {loading ? (
        renderSkeletonTable()
      ) : (
        <Table
          rowKey="id"
          dataSource={filteredProducts}
          columns={columns}
          pagination={{ pageSize: 8 }}
          style={{
            background: isDark ? "#141414" : "#fff",
            color: isDark ? "#fff" : "#000",
          }}
          className={isDark ? "dark-table" : ""}
        />
      )}

      {modalData && (
        <ProductModal
          data={modalData}
          close={() => setModalData(null)}
          refresh={loadProducts}
        />
      )}
    </div>
  );
}
