"use client";

import React from "react";
import { Skeleton, Card } from "antd";

export default function RandomProduct({ products }) {
  const [data, setData] = React.useState(null);

  React.useEffect(() => {
    if (!products || products.length === 0) return;

    const timer = setTimeout(() => {
      const random = products[Math.floor(Math.random() * products.length)];
      setData(random);
    }, 1500); 

    return () => clearTimeout(timer);
  }, [products]);

  if (!data) {
    return (
      <Card style={{ width: 250 }}>
        <Skeleton.Image
          active
          style={{ width: 200, height: 150, marginBottom: 8 }}
        />
        <Skeleton active paragraph={{ rows: 1 }} />
      </Card>
    );
  }

  return (
    <Card style={{ width: 250, textAlign: "center" }}>
      <img
        src={data.image}
        width={200}
        height={150}
        style={{
          objectFit: "cover",
          borderRadius: 10,
          marginBottom: 10,
        }}
      />
      <p style={{ fontWeight: "bold" }}>{data.name}</p>
    </Card>
  );
}
