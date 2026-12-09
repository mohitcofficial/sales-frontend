"use client";

import { Calculator } from "lucide-react";
import styles from "../page.module.css";
import { formatCurrency } from "../utils/quotation.utils";

export default function PriceSummary({ form, updateField, calculations }) {
  const taxModes = [
    { value: "exclusive", label: "Tax Exclusive" },
    { value: "inclusive", label: "Tax Inclusive" },
    { value: "none", label: "No Tax" },
  ];

  return (
    <section className={styles.card}>
      <div className={`${styles.cardHeader} ${styles.spaceBetween}`}>
        <div className={styles.leftHeading}>
          <div className={styles.sectionIcon}>
            <Calculator size={19} />
          </div>

          <div>
            <h2>Price Summary</h2>
            <p>Quotation amount breakdown</p>
          </div>
        </div>
        <div className={styles.rightHeading}>
          <label>Summary Visibility :</label>
          <input
            type="checkbox"
            checked={form.summaryVisibility}
            className={styles.summaryCheck}
            onChange={(e) => updateField("summaryVisibility", e.target.checked)}
          />
        </div>
      </div>

      <div className={styles.taxModeSection}>
        <label>Tax Calculation Mode</label>

        <div className={styles.taxModeOptions}>
          {taxModes.map((mode) => (
            <button
              key={mode.value}
              type="button"
              className={`${styles.taxModeButton} ${
                form.taxMode === mode.value ? styles.activeTaxMode : ""
              }`}
              onClick={() => updateField("taxMode", mode.value)}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.summaryRows}>
        <div className={styles.summaryRow}>
          <span>Subtotal</span>
          <strong>{formatCurrency(calculations.subtotal)}</strong>
        </div>

        <div className={styles.summaryRow}>
          <span>Total Discount</span>

          <strong className={styles.discountValue}>
            - {formatCurrency(calculations.discountTotal)}
          </strong>
        </div>

        <div className={styles.summaryRow}>
          <span>Taxable Amount</span>

          <strong>{formatCurrency(calculations.taxableAmount)}</strong>
        </div>

        <div className={styles.summaryRow}>
          <span>Total Tax</span>

          <strong>{formatCurrency(calculations.taxTotal)}</strong>
        </div>
      </div>

      <div className={styles.grandTotal}>
        <div>
          <span>Grand Total</span>
          <small>Final quotation amount</small>
        </div>

        <strong>{formatCurrency(calculations.grandTotal)}</strong>
      </div>
    </section>
  );
}
