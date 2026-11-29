import React, { useState } from "react";
import styles from "./Dashboard.module.css";

function Dashboard() {
  const [activeMenu, setActiveMenu] = useState("dashboard");

  const menuItems = [
    { id: "dashboard", label: "Dashboard" },
    { id: "inventory", label: "Inventory & Stock" },
    { id: "products", label: "Products Catalog" },
    { id: "orders", label: "Purchase & Sales" },
    { id: "suppliers", label: "Suppliers" },
    { id: "reports", label: "Analytics & Reports" },
  ];

  const stats = [
    {
      title: "Total Products",
      value: "1,420",
      badge: "+4.5% this month",
      type: "positive",
    },
    {
      title: "Total Stock Value",
      value: "$84,590",
      badge: "+12.1% vs last mo",
      type: "positive",
    },
    {
      title: "Low Stock Alerts",
      value: "18 Items",
      badge: "Needs Reorder",
      type: "warning",
    },
    {
      title: "Out of Stock",
      value: "5 Items",
      badge: "Critical Action",
      type: "danger",
    },
  ];

  const recentMovements = [
    {
      id: "SKU-1042",
      name: "Wireless Barcode Scanner",
      category: "Electronics",
      qty: "+50",
      status: "In Stock",
      date: "Today, 10:30 AM",
    },
    {
      id: "SKU-2089",
      name: "Thermal Label Printer",
      category: "Hardware",
      qty: "-12",
      status: "Low Stock",
      date: "Today, 09:15 AM",
    },
    {
      id: "SKU-3011",
      name: "Heavy Duty Packing Tape",
      category: "Packaging",
      qty: "+200",
      status: "In Stock",
      date: "Yesterday",
    },
    {
      id: "SKU-4055",
      name: "A4 Thermal Paper Rolls",
      category: "Supplies",
      qty: "-45",
      status: "Out of Stock",
      date: "Yesterday",
    },
  ];

  return (
    <div className={styles.dashboard}>
      {/* Sidebar Section */}
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <span className={styles.logoBadge}>MIS</span>
          <span>Inventory & Stock</span>
        </div>

        <nav className={styles.navMenu}>
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`${styles.navItem} ${activeMenu === item.id ? styles.active : ""}`}
              onClick={() => setActiveMenu(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <p className={styles.warehouseTitle}>Main Warehouse</p>
          <span className={styles.warehouseStatus}>● System Online</span>
        </div>
      </aside>

      {/* Main Content Section */}
      <main className={styles.mainContent}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.pageTitle}>Stock Overview</h1>
            <p className={styles.pageSubtitle}>
              Monitor real-time warehouse inventory and stock levels
            </p>
          </div>
          <div className={styles.headerActions}>
            <input
              type="text"
              placeholder="Search SKU or product..."
              className={styles.searchInput}
            />
            <button className={styles.primaryBtn}>+ Add New Stock</button>
          </div>
        </header>

        {/* KPI Cards */}
        <section className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <div key={index} className={styles.statCard}>
              <span className={styles.statTitle}>{stat.title}</span>
              <h2 className={styles.statValue}>{stat.value}</h2>
              <span className={`${styles.statBadge} ${styles[stat.type]}`}>
                {stat.badge}
              </span>
            </div>
          ))}
        </section>

        {/* Recent Stock Movements Table */}
        <section className={styles.tableSection}>
          <div className={styles.tableHeader}>
            <h3>Recent Stock Movements</h3>
            <button className={styles.linkBtn}>View All Logs</button>
          </div>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>SKU Code</th>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Stock Change</th>
                  <th>Status</th>
                  <th>Last Updated</th>
                </tr>
              </thead>
              <tbody>
                {recentMovements.map((item) => (
                  <tr key={item.id}>
                    <td className={styles.skuCode}>{item.id}</td>
                    <td className={styles.productName}>{item.name}</td>
                    <td>{item.category}</td>
                    <td
                      className={
                        item.qty.startsWith("+")
                          ? styles.qtyPlus
                          : styles.qtyMinus
                      }
                    >
                      {item.qty}
                    </td>
                    <td>
                      <span
                        className={`${styles.statusPill} ${
                          item.status === "In Stock"
                            ? styles.inStock
                            : item.status === "Low Stock"
                              ? styles.lowStock
                              : styles.outOfStock
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className={styles.dateText}>{item.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
