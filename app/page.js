"use client";

import Link from "next/link";
import { useContext } from "react";
import { AppContext } from "./providers/AppContextProvider";

export default function Home() {
  const { theme } = useContext(AppContext);
  const isDark = theme === "dark";

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "60px 20px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        transition: "0.3s",
        background: isDark ? "#0d0d0d" : "#f5f5f5",
      }}
    >
      <h1
        style={{
          fontSize: "42px",
          marginBottom: "10px",
          fontWeight: "700",
          color: isDark ? "white" : "#111",
        }}
      >
        Welcome to Products App
      </h1>

      <p
        style={{
          fontSize: "18px",
          color: isDark ? "#bbb" : "#555",
          marginBottom: "40px",
          textAlign: "center",
          maxWidth: "500px",
        }}
      >
        Manage your products with ease. Navigate to the dashboard or start
        organizing your products right away.
      </p>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <Link
          href="/dashboard"
          style={{
            padding: "18px 32px",
            background: isDark ? "#1a73e8" : "#1677ff",
            color: "white",
            borderRadius: "10px",
            fontSize: "18px",
            textDecoration: "none",
            fontWeight: "600",
            boxShadow: isDark
              ? "0 4px 12px rgba(255,255,255,0.1)"
              : "0 4px 10px rgba(0,0,0,0.15)",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            transition: "0.3s",
          }}
        >
          Go to Dashboard
        </Link>

        <Link
          href="/products"
          style={{
            padding: "18px 32px",
            background: isDark ? "#111" : "white",
            color: isDark ? "#1a73e8" : "#1677ff",
            border: `2px solid ${isDark ? "#1a73e8" : "#1677ff"}`,
            borderRadius: "10px",
            fontSize: "18px",
            textDecoration: "none",
            fontWeight: "600",
            boxShadow: isDark
              ? "0 4px 12px rgba(255,255,255,0.05)"
              : "0 4px 10px rgba(0,0,0,0.1)",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            transition: "0.3s",
          }}
        >
          Manage Products
        </Link>
      </div>
    </div>
  );
}
