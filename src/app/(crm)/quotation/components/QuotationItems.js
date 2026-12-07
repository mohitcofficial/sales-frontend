"use client";

import { ChevronDown, Package, Plus, Trash2 } from "lucide-react";

import styles from "../page.module.css";
import {
  createEmptyItem,
  formatCurrency,
  calculateItemTotal,
} from "../utils/quotation.utils";

export default function QuotationItems({
  form,
  setForm,
  updateItem,
  addItem,
  removeItem,
}) {
  return (
    <section className={styles.card}>
      <div className={styles.itemsHeader}>
        <div className={styles.cardHeader}>
          <div className={styles.sectionIcon}>
            <Package size={19} />
          </div>

          <div>
            <h2>Quotation Items</h2>
            <p>Add locations and services to this quotation</p>
          </div>
        </div>

        <button
          type="button"
          className={styles.addItemButton}
          onClick={addItem}
        >
          <Plus size={17} />
          Add Item
        </button>
      </div>

      <div className={styles.itemsList}>
        {form.items.map((item, index) => {
          const itemTotal = calculateItemTotal(item, form.taxMode);

          return (
            <div className={styles.itemCard} key={index}>
              <div className={styles.itemHeader}>
                <div className={styles.itemTitle}>
                  <span className={styles.itemNumber}>{index + 1}</span>

                  <div>
                    <h3>Item {index + 1}</h3>
                    <p>Location and service details</p>
                  </div>
                </div>

                {form.items.length > 1 && (
                  <button
                    type="button"
                    className={styles.removeButton}
                    onClick={() => removeItem(index)}
                    title="Remove item"
                  >
                    <Trash2 size={17} />
                  </button>
                )}
              </div>

              <div className={styles.itemGrid}>
                {/* State */}
                <div className={styles.formGroup}>
                  <label>State Name *</label>

                  <input
                    type="text"
                    placeholder="Enter state"
                    value={item.stateName}
                    onChange={(e) =>
                      updateItem(index, "stateName", e.target.value)
                    }
                  />
                </div>

                {/* City */}
                <div className={styles.formGroup}>
                  <label>City Name *</label>

                  <input
                    type="text"
                    placeholder="Enter city"
                    value={item.cityName}
                    onChange={(e) =>
                      updateItem(index, "cityName", e.target.value)
                    }
                  />
                </div>

                {/* Location */}
                <div className={styles.formGroup}>
                  <label>Location Name</label>

                  <input
                    type="text"
                    placeholder="Enter location"
                    value={item.locationName}
                    onChange={(e) =>
                      updateItem(index, "locationName", e.target.value)
                    }
                  />
                </div>

                {/* Service */}
                <div className={styles.formGroup}>
                  <label>Service *</label>

                  <div className={styles.selectWrapper}>
                    <select
                      value={item.service}
                      onChange={(e) =>
                        updateItem(index, "service", e.target.value)
                      }
                    >
                      <option value="">Select service</option>
                      <option value="Virtual Office">Virtual Office</option>
                      <option value="GST Registration">GST Registration</option>
                      <option value="Business Registration">
                        Business Registration
                      </option>
                      <option value="Mailing Address">Mailing Address</option>
                      <option value="Coworking Space">Coworking Space</option>
                      <option value="Other">Other</option>
                    </select>

                    <ChevronDown size={16} />
                  </div>
                </div>

                {/* Plan */}
                <div className={styles.formGroup}>
                  <label>Plan Name</label>

                  <input
                    type="text"
                    placeholder="e.g. Premium Plan"
                    value={item.planName}
                    onChange={(e) =>
                      updateItem(index, "planName", e.target.value)
                    }
                  />
                </div>

                {/* Duration */}
                <div className={styles.formGroup}>
                  <label>Duration</label>

                  <div className={styles.durationInput}>
                    <input
                      type="number"
                      min="1"
                      value={item.duration}
                      onChange={(e) =>
                        updateItem(index, "duration", e.target.value)
                      }
                    />

                    <select
                      value={item.durationUnit}
                      onChange={(e) =>
                        updateItem(index, "durationUnit", e.target.value)
                      }
                    >
                      <option value="months">Months</option>
                      <option value="years">Years</option>
                    </select>
                  </div>
                </div>

                {/* Quantity */}
                <div className={styles.formGroup}>
                  <label>Quantity</label>

                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) =>
                      updateItem(index, "quantity", e.target.value)
                    }
                  />
                </div>

                {/* Unit Price */}
                <div className={styles.formGroup}>
                  <label>Unit Price (₹) *</label>

                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    value={item.unitPrice}
                    onChange={(e) =>
                      updateItem(index, "unitPrice", e.target.value)
                    }
                  />
                </div>

                {/* Discount */}
                <div className={styles.formGroup}>
                  <label>Discount</label>

                  <div className={styles.durationInput}>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0"
                      value={item.discount}
                      onChange={(e) =>
                        updateItem(index, "discount", e.target.value)
                      }
                    />

                    <select
                      value={item.discountType}
                      onChange={(e) =>
                        updateItem(index, "discountType", e.target.value)
                      }
                    >
                      <option value="amount">₹ Amount</option>
                      <option value="percentage">%</option>
                    </select>
                  </div>
                </div>

                {/* Tax */}
                <div className={styles.formGroup}>
                  <label>Tax Rate (%)</label>

                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.taxRate}
                    onChange={(e) =>
                      updateItem(index, "taxRate", e.target.value)
                    }
                  />
                </div>
              </div>

              {/* Item Total */}
              <div className={styles.itemFooter}>
                <span>Item Total</span>

                <strong>{formatCurrency(itemTotal.total)}</strong>
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        className={styles.addAnotherButton}
        onClick={addItem}
      >
        <Plus size={17} />
        Add Another Item
      </button>
    </section>
  );
}
