import "./globals.css";
import AppContextProvider from "./providers/AppContextProvider";
import ThemeToggle from "./components/ThemeToggle";
import Sidebar from "./components/Sidebar";
import { Layout } from "antd";
import AntdClientProvider from "./providers/AntdRootProvider";

export const metadata = {
  title: "Products App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AntdClientProvider>
          <AppContextProvider>
            <Layout style={{ minHeight: "100vh" }}>
              <Sidebar />
              <Layout style={{ padding: 20 }}>
                <div style={{ marginBottom: 20 }}>
                  <ThemeToggle />
                </div>
                {children}
              </Layout>
            </Layout>
          </AppContextProvider>
        </AntdClientProvider>
      </body>
    </html>
  );
}
