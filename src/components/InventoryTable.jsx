import React, { useState } from "react";
import styles from "./InventoryTable.module.css";

const InventoryTable = ({ products, onUpdateStock, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const getStockStatus = (quantity, minStock) => {
    if (quantity === 0)
      return { label: "ناموجود", className: styles.badgeDanger, key: "out" };
    if (quantity <= minStock)
      return {
        label: "کمبود موجودی",
        className: styles.badgeWarning,
        key: "low",
      };
    return { label: "موجود", className: styles.badgeSuccess, key: "in" };
  };

  const filteredProducts = products.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const status = getStockStatus(item.quantity, item.minStock).key;
    const matchesFilter = filterStatus === "all" || status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className={styles.container}>
      <div className={styles.controls}>
        <input
          type="text"
          placeholder="جستجو بر اساس نام کالا یا کد SKU..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={styles.searchInput}
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className={styles.filterSelect}
        >
          <option value="all">همه وضعیت‌ها</option>
          <option value="in">موجود</option>
          <option value="low">کمبود موجودی</option>
          <option value="out">ناموجود</option>
        </select>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>کد کالا (SKU)</th>
              <th>نام کالا</th>
              <th>دسته‌بندی</th>
              <th>تعداد موجود</th>
              <th>قیمت واحد</th>
              <th>وضعیت</th>
              <th>عملیات سریع</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((item) => {
                const status = getStockStatus(item.quantity, item.minStock);
                return (
                  <tr key={item.id}>
                    <td className={styles.sku}>{item.sku}</td>
                    <td className={styles.name}>{item.name}</td>
                    <td>{item.category}</td>
                    <td>
                      <div className={styles.stockControl}>
                        <button
                          onClick={() => onUpdateStock(item.id, -1)}
                          disabled={item.quantity === 0}
                          className={styles.qtyBtn}
                        >
                          -
                        </button>
                        <span className={styles.qtyValue}>{item.quantity}</span>
                        <button
                          onClick={() => onUpdateStock(item.id, 1)}
                          className={styles.qtyBtn}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td>{item.price.toLocaleString("fa-IR")}</td>
                    <td>
                      <span className={`${styles.badge} ${status.className}`}>
                        {status.label}
                      </span>
                    </td>
                    <td>
                      <button
                        onClick={() => onDelete(item.id)}
                        className={styles.deleteBtn}
                      >
                        حذف
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="7" className={styles.emptyState}>
                  کالایی با این مشخصات یافت نشد.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryTable;
