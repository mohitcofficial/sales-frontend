"use client";

import { AlertCircle, CheckCircle2, UserRound } from "lucide-react";

import styles from "../page.module.css";

export default function LeadInformation({
  leadSearch,
  setLeadSearch,
  leadSearching,
  leadValid,
  selectedLead,
}) {
  return (
    <section className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.sectionIcon}>
          <UserRound size={19} />
        </div>

        <div>
          <h2>Lead Information</h2>
          <p>Link quotation to an existing lead</p>
        </div>
      </div>

      <div className={styles.formGroup}>
        <label>Search Lead ID</label>

        <div className={styles.searchContainer}>
          <input
            type="text"
            placeholder="Enter lead ID..."
            value={leadSearch}
            onChange={(e) => setLeadSearch(e.target.value)}
          />

          <div className={styles.validationIcon}>
            {leadSearching && (
              <span className={styles.searchLoader}>Searching...</span>
            )}

            {!leadSearching && leadValid === true && (
              <CheckCircle2 size={21} color="#16a34a" />
            )}

            {!leadSearching && leadValid === false && (
              <AlertCircle size={21} color="#dc2626" />
            )}
          </div>
        </div>

        {!leadSearching && leadValid === true && selectedLead && (
          <div className={styles.validationSuccess}>
            <CheckCircle2 size={15} />
            Valid lead found
            <strong>
              {selectedLead.name || selectedLead.companyName || "Lead"}
            </strong>
          </div>
        )}

        {!leadSearching && leadValid === false && (
          <div className={styles.validationError}>
            <AlertCircle size={15} />
            Invalid Lead ID. No matching lead found.
          </div>
        )}

        <small>
          Enter an existing Lead ID. The system will automatically verify it.
        </small>
      </div>
    </section>
  );
}
