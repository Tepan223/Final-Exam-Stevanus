"use client";

import { App as AntdApp, ConfigProvider } from "antd";

export default function AntdClientProvider({ children }) {
  return (
    <ConfigProvider>
      <AntdApp>{children}</AntdApp>
    </ConfigProvider>
  );
}
