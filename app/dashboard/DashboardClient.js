"use client";
import { Card, Skeleton, Row, Col, Typography } from "antd";
import RandomProduct from "./RandomProduct";
import { useEffect, useState, useContext } from "react";
import { AppContext } from "../providers/AppContextProvider";

const { Title, Text } = Typography;

export default function DashboardClient({ initialProducts }) {
  const [products, setProducts] = useState(initialProducts);
  const [loading, setLoading] = useState(true);

  const { theme } = useContext(AppContext);
  const isDark = theme === "dark";

  const pageStyle = {
    background: isDark ? "#0d0d0d" : "#fafafa",
    minHeight: "100vh",
    padding: 24,
    color: isDark ? "#fff" : "#000",
  };

  const cardStyle = {
    background: isDark ? "#1c1c1c" : "#ffffff",
    color: isDark ? "#fff" : "#000",
    borderRadius: 12,
    borderColor: isDark ? "#333" : "#e6e6e6",
    padding: 16,
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 600);

    if (!initialProducts) {
      loadProducts();
    }

    return () => clearTimeout(timer);
  }, []);

  async function loadProducts() {
    setLoading(true);
    try {
      await new Promise((res) => setTimeout(res, 1000));

      const res = await fetch("https://course.summitglobal.id/products", {
        cache: "no-store",
      });

      const json = await res.json();
      setProducts(json?.body?.data || []);
    } catch {
      setProducts([]);
    }

    setLoading(false);
  }

  if (loading) {
    return (
      <div style={pageStyle}>
        <Title level={2} style={{ color: isDark ? "#fff" : "#000" }}>
          Dashboard
        </Title>

        <Row gutter={[24, 24]}>
          <Col xs={24} md={12}>
            <Card style={cardStyle}>
              <Skeleton.Input active style={{ width: 120, marginBottom: 12 }} />
              <Skeleton.Input active style={{ width: 80, height: 32 }} />
            </Card>
          </Col>

          <Col xs={24} md={12}>
            <Card style={cardStyle}>
              <Skeleton.Input active style={{ width: 160, marginBottom: 12 }} />
              <Skeleton.Input active style={{ width: 80, height: 32 }} />
            </Card>
          </Col>

          <Col xs={24}>
            <Card title="Categories" style={cardStyle}>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <Skeleton.Input active style={{ width: 140, height: 16 }} />
                <Skeleton.Input active style={{ width: 120, height: 16 }} />
                <Skeleton.Input active style={{ width: 160, height: 16 }} />
                <Skeleton.Input active style={{ width: 100, height: 16 }} />
              </div>
            </Card>
          </Col>

          <Col xs={24}>
            <Card title="Random Product" style={cardStyle}>
              <Skeleton.Image
                active
                style={{ width: 260, height: 160, borderRadius: 8, marginBottom: 12 }}
              />
              <Skeleton active paragraph={{ rows: 2 }} />
            </Card>
          </Col>
        </Row>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div style={pageStyle}>
        <Title level={2} style={{ color: isDark ? "#fff" : "#000" }}>
          Dashboard
        </Title>

        <Card style={cardStyle}>No products found.</Card>
      </div>
    );
  }

  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div style={pageStyle}>
      <Title level={2} style={{ color: isDark ? "#fff" : "#000" }}>
        Dashboard
      </Title>

      <Row gutter={[24, 24]}>
        <Col xs={24} md={12}>
          <Card style={cardStyle}>
            <Title level={4} style={{ margin: 0 }}>
              Total Products
            </Title>
            <Text style={{ fontSize: 32, fontWeight: "bold" }}>
              {products.length}
            </Text>
          </Card>
        </Col>

        <Col xs={24} md={12}>
          <Card style={cardStyle}>
            <Title level={4} style={{ margin: 0 }}>
              Total Categories
            </Title>
            <Text style={{ fontSize: 32, fontWeight: "bold" }}>
              {categories.length}
            </Text>
          </Card>
        </Col>

        <Col xs={24}>
          <Card title="Categories" style={cardStyle}>
            {categories.map((c) => (
              <Text
                key={c}
                style={{
                  display: "block",
                  marginBottom: 6,
                  fontSize: 16,
                  color: isDark ? "#ddd" : "#333",
                }}
              >
                • {c}
              </Text>
            ))}
          </Card>
        </Col>

        <Col xs={24}>
          <Card title="Random Product" style={cardStyle}>
            <RandomProduct products={products} />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
