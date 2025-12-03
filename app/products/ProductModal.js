"use client";

import {
  Modal,
  Form,
  Input,
  InputNumber,
  Button,
  Select,
  Row,
  Col,
  Divider,
  Typography,
  Card,
  notification,
} from "antd";

import { useEffect, useState } from "react";

export default function ProductModal({ data, close, refresh }) {
  const [form] = Form.useForm();
  const isEdit = !!data?.id;

  const [imageUrl, setImageUrl] = useState(data?.image || "");
  const [categories, setCategories] = useState([]);

  const [api, contextHolder] = notification.useNotification();

  const loadCategories = async () => {
    try {
      const res = await fetch("/products/api", { cache: "no-store" });
      const json = await res.json();

      const unique = [...new Set(json.map((p) => p.category || "Uncategorized"))];
      setCategories(unique);
    } catch {
      api.error({
        message: "Category Error",
        description: "Failed to load categories",
      });
    }
  };

  useEffect(() => {
    loadCategories();

    if (isEdit) {
      form.setFieldsValue(data);
      setImageUrl(data.image);
    } else {
      form.resetFields();
      setImageUrl("");
    }
  }, [data]);

  const onSubmit = async () => {
    try {
      const values = await form.validateFields();

      const payload = {
        name: values.name.trim(),
        description: values.description.trim(),
        price: values.price,
        stock: values.stock,
        category: values.category,
        image: values.image,
      };

      const url = isEdit ? `/products/api?id=${data.id}` : "/products/api";

      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          body: {
            data: payload, // ← FORMAT YANG BENAR
          },
        }),
      });

      if (!res.ok) {
        return api.error({
          message: "Save Failed",
          description: "Unable to save product",
        });
      }

      api.success({
        message: isEdit ? "Product Updated" : "Product Created",
        description: isEdit
          ? "Product updated successfully."
          : "Product created successfully.",
      });

      close();
      refresh?.();
    } catch (err) {
      api.error({
        message: "Validation Error",
        description: "Please complete all required fields.",
      });
    }
  };

  return (
    <>
      {contextHolder}

      <Modal
        open={true}
        onCancel={close}
        footer={false}
        centered
        width={700}
        title={
          <Typography.Title level={3} style={{ margin: 0 }}>
            {isEdit ? "Edit Product" : "Add New Product"}
          </Typography.Title>
        }
      >
        <Divider />

        <Form form={form} layout="vertical">
          <Row gutter={20}>
            <Col span={14}>
              <Form.Item
                name="name"
                label="Product Name"
                rules={[{ required: true, message: "Product name is required" }]}
              >
                <Input size="large" placeholder="Enter name..." />
              </Form.Item>

              <Form.Item
                name="description"
                label="Description"
                rules={[{ required: true, message: "Description required" }]}
              >
                <Input.TextArea rows={4} size="large" />
              </Form.Item>

              <Row gutter={12}>
                <Col span={12}>
                  <Form.Item
                    name="price"
                    label="Price"
                    rules={[{ required: true, message: "Price is required" }]}
                  >
                    <InputNumber min={0} size="large" style={{ width: "100%" }} />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    name="stock"
                    label="Stock"
                    rules={[{ required: true, message: "Stock is required" }]}
                  >
                    <InputNumber min={0} size="large" style={{ width: "100%" }} />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                name="category"
                label="Category"
                rules={[{ required: true, message: "Category required" }]}
              >
                <Select size="large" placeholder="Select category">
                  {categories.map((cat) => (
                    <Select.Option key={cat} value={cat}>
                      {cat}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col span={10}>
              <Card>
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    style={{
                      width: "100%",
                      height: 200,
                      borderRadius: 10,
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: 200,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "#eee",
                      borderRadius: 10,
                    }}
                  >
                    No Image
                  </div>
                )}
              </Card>

              <Form.Item
                name="image"
                label="Image URL"
                rules={[{ required: true, message: "Image URL required" }]}
              >
                <Input
                  size="large"
                  placeholder="https://example.com/photo.jpg"
                  onChange={(e) => setImageUrl(e.target.value)}
                />
              </Form.Item>
            </Col>
          </Row>

          <Divider />

          <Button type="primary" size="large" block onClick={onSubmit}>
            {isEdit ? "Save Changes" : "Create Product"}
          </Button>
        </Form>
      </Modal>
    </>
  );
}
