import React, { useState } from "react";
import styles from "./AddProductForm.module.css";

const AddProductForm = ({ onAddProduct }) => {
  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    category: "الکترونیک",
    quantity: 0,
    minStock: 5,
    price: 0,
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.sku.trim()) return;

    onAddProduct({
      ...formData,
      id: Date.now(),
    });

    setFormData({
      name: "",
      sku: "",
      category: "الکترونیک",
      quantity: 0,
      minStock: 5,
      price: 0,
    });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.formContainer}>
      <h3 className={styles.heading}>ثبت کالای جدید در انبار</h3>
      <div className={styles.formGrid}>
        <div className={styles.field}>
          <label>نام کالا *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="مثلاً: لپ‌تاپ لنوو"
            required
          />
        </div>

        <div className={styles.field}>
          <label>کد کالا (SKU) *</label>
          <input
            type="text"
            name="sku"
            value={formData.sku}
            onChange={handleChange}
            placeholder="مثلاً: LNV-102"
            required
          />
        </div>

        <div className={styles.field}>
          <label>دسته‌بندی</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="الکترونیک">الکترونیک</option>
            <option value="لوازم اداری">لوازم اداری</option>
            <option value="مواد اولیه">مواد اولیه</option>
            <option value="سایر">سایر</option>
          </select>
        </div>

        <div className={styles.field}>
          <label>موجودی اولیه</label>
          <input
            type="number"
            name="quantity"
            min="0"
            value={formData.quantity}
            onChange={handleChange}
          />
        </div>

        <div className={styles.field}>
          <label>حداقل موجودی (نقطه هشدار)</label>
          <input
            type="number"
            name="minStock"
            min="1"
            value={formData.minStock}
            onChange={handleChange}
          />
        </div>

        <div className={styles.field}>
          <label>قیمت واحد</label>
          <input
            type="number"
            name="price"
            min="0"
            value={formData.price}
            onChange={handleChange}
          />
        </div>
      </div>

      <button type="submit" className={styles.submitBtn}>
        افزودن به انبار
      </button>
    </form>
  );
};

export default AddProductForm;
