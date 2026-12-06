import React, { ChangeEvent, useEffect, useMemo, useState } from "react";
import { productsList } from "./data";

/**
 * Objective of this excercise is to
 * - render list of products
 * - search products
 *    - search products when user has input at least 2 characters and every multiple of 2 characters
 * - sort by product name
 *  - ascending
 *  - descending
 */

function App() {
  const [userInput, setUserInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortMode, setSortMode] = useState<"asc" | "desc" | "none">("none");

  function onSearch(e: ChangeEvent<HTMLInputElement>) {
    setUserInput(e.target.value);
    updateSearchTerm(e.target.value);
  }

  function updateSearchTerm(term: string) {
    const trimmed = term.trim();
    if (
      trimmed.length === 0 ||
      (trimmed.length >= 2 && trimmed.length % 2 === 0)
    ) {
      setSearchTerm(trimmed);
    }
  }

  function onSort(type: "asc" | "desc" | "none") {
    setSortMode(type);
  }

  const filteredProductList = useMemo(() => {
    let currentProductList = [...productsList];

    if (searchTerm) {
      currentProductList = productsList.filter((item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    if (sortMode !== "none") {
      currentProductList.sort((a, b) => {
        if (sortMode === "asc") {
          return a.title.localeCompare(b.title);
        }

        return b.title.localeCompare(a.title);
      });
    }

    return currentProductList;
  }, [searchTerm, sortMode]);

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 800,
        margin: "0 auto",
        padding: 24,
        display: "flex",
        flexDirection: "column",
        gap: 16,
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ display: "flex", gap: 8 }}>
        <input
          type="text"
          id="search"
          placeholder="Search products..."
          value={userInput}
          onChange={onSearch}
          style={{
            flex: 1,
            minWidth: 0,
            padding: "12px 16px",
            border: "1px solid #d1d5db",
            borderRadius: 8,
            fontSize: 14,
          }}
        />

        <button
          type="button"
          onClick={() => onSort("asc")}
          style={{
            padding: "12px 16px",
            border: "1px solid #d1d5db",
            borderRadius: 8,
            backgroundColor: "#f9fafb",
            color: "#374151",
            fontWeight: 500,
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          ↑ Title
        </button>

        <button
          type="button"
          onClick={() => onSort("desc")}
          style={{
            padding: "12px 16px",
            border: "1px solid #d1d5db",
            borderRadius: 8,
            backgroundColor: "#f9fafb",
            color: "#374151",
            fontWeight: 500,
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          ↓ Title
        </button>
      </div>

      <p style={{ margin: 0, fontSize: 14, color: "#6b7280" }}>
        {searchTerm ? `Search results for "${searchTerm}"` : "All products"} —{" "}
        {filteredProductList.length} results
      </p>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {filteredProductList.map((product) => (
          <div
            key={product.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 16,
              padding: 16,
              border: "1px solid #e5e7eb",
              borderRadius: 8,
              backgroundColor: "#ffffff",
              boxShadow: "0 2px 4px rgba(0, 0, 0, 0.04)",
            }}
          >
            <span
              style={{
                fontSize: 15,
                fontWeight: 500,
                color: "#1f2937",
              }}
            >
              {product.title}
            </span>

            <span
              style={{
                fontSize: 16,
                fontWeight: 600,
                color: "#15803d",
              }}
            >
              ${product.price.toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
