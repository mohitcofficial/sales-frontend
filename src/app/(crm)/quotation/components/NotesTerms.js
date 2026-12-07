"use client";

import { Receipt } from "lucide-react";
import styles from "../page.module.css";

export default function NotesTerms({ form, updateField }) {
  return (
    <section className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.sectionIcon}>
          <Receipt size={19} />
        </div>

        <div>
          <h2>Notes & Terms</h2>
          <p>Additional quotation information</p>
        </div>
      </div>

      <div className={styles.formGroup}>
        <label>Notes</label>

        <textarea
          rows={4}
          placeholder="Enter quotation notes..."
          value={form.notes}
          onChange={(e) => updateField("notes", e.target.value)}
        />
      </div>

      <div className={styles.formGroup}>
        <label>Terms & Conditions</label>

        <textarea
          rows={5}
          placeholder="Enter terms and conditions..."
          value={form.terms}
          onChange={(e) => updateField("terms", e.target.value)}
        />
      </div>
    </section>
  );
}
