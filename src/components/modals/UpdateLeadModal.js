"use client";

import {
  Briefcase,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Save,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { useAuth } from "@/context/AuthContext";
import LeadApiServices from "@/services/api/Lead.api.services";
import styles from "./UpdateLeadModal.module.css";

const serviceOptions = [
  { value: "gst_registration", label: "GST Registration" },
  { value: "business_registration", label: "Business Registration" },
  { value: "mailing_address", label: "Mailing Address" },
  { value: "collaboration", label: "Collaboration" },
  { value: "coworking", label: "Coworking" },
];

const sourceOptions = [
  { value: "mail", label: "Mail" },
  { value: "call", label: "Call" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "meta", label: "Meta" },
  { value: "referral", label: "Referral" },
];

const statusOptions = [
  { value: "new", label: "New" },
  { value: "interested", label: "Interested" },
  { value: "not_interested", label: "Not Interested" },
  { value: "unreachable", label: "Unreachable" },
  { value: "converted", label: "Converted" },
];

const getInitialFormData = (lead) => ({
  name: lead?.name || "",
  phoneNumber: lead?.phoneNumber || "",
  email: lead?.email || "",
  service: lead?.service || "",
  location: lead?.location || "",
  budget: lead?.budget || "",
  source: lead?.source || "mail",
  status: lead?.status || "new",
  assignedTo:
    typeof lead?.assignedTo === "object"
      ? lead?.assignedTo?._id || ""
      : lead?.assignedTo || "",
  profit: lead?.profit ?? 0,
  convertedAt: lead?.convertedAt
    ? new Date(lead.convertedAt).toLocaleDateString("en-CA", {
        timeZone: "Asia/Kolkata",
      })
    : "",
  remark: lead?.remark || "",
});

export default function UpdateLeadModal({ currentLead, onClose, fetchLead }) {
  const [formData, setFormData] = useState(() =>
    getInitialFormData(currentLead),
  );
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const users = [user];

  useEffect(() => {
    setFormData(getInitialFormData(currentLead));
  }, [currentLead]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.phoneNumber.trim()) {
      toast.error("Phone number is required");
      return false;
    }

    if (!/^[6-9]\d{9}$/.test(formData.phoneNumber.trim())) {
      toast.error("Enter a valid 10-digit Indian mobile number");
      return false;
    }

    if (
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      toast.error("Enter a valid email address");
      return false;
    }

    if (formData.profit !== "" && Number(formData.profit) < 0) {
      toast.error("Profit cannot be negative");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const payload = {
      ...formData,
      name: formData.name.trim(),
      phoneNumber: formData.phoneNumber.trim(),
      email: formData.email.trim(),
      location: formData.location.trim(),
      budget: formData.budget.trim(),
      remark: formData.remark.trim(),
      profit: Number(formData.profit) || 0,
      assignedTo: formData.assignedTo || null,
      convertedAt: formData.convertedAt
        ? new Date(`${formData.convertedAt}T00:00:00`)
        : null,
    };

    try {
      setLoading(true);

      await LeadApiServices.updateLead(payload, currentLead._id);

      toast.success("Lead updated successfully!");

      await fetchLead?.();
      onClose();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update lead");
    } finally {
      setLoading(false);
    }
  };

  if (!currentLead) return null;

  return (
    <div className={styles.overlay} onMouseDown={onClose}>
      <div className={styles.modal} onMouseDown={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div className={styles.headerInfo}>
            <div className={styles.headerIcon}>
              <UserRound size={21} />
            </div>

            <div>
              <h2>Update Lead</h2>
              <p>Edit lead information and assignment</p>
            </div>
          </div>

          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            disabled={loading}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.body}>
            {/* Contact Information */}
            <section className={styles.section}>
              <div className={styles.sectionTitle}>
                <UserRound size={17} />
                <h3>Contact Information</h3>
              </div>

              <div className={styles.grid2}>
                <div className={styles.formGroup}>
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter lead name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>
                    Phone Number <span>*</span>
                  </label>
                  <div className={styles.inputWithIcon}>
                    <Phone size={16} />
                    <input
                      type="tel"
                      name="phoneNumber"
                      placeholder="10-digit mobile number"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      maxLength={10}
                      required
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label>Email Address</label>
                  <div className={styles.inputWithIcon}>
                    <Mail size={16} />
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter email address"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label>Location</label>
                  <div className={styles.inputWithIcon}>
                    <MapPin size={16} />
                    <input
                      type="text"
                      name="location"
                      placeholder="Enter location"
                      value={formData.location}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Service Information */}
            <section className={styles.section}>
              <div className={styles.sectionTitle}>
                <Briefcase size={17} />
                <h3>Service Information</h3>
              </div>

              <div className={styles.grid2}>
                <div className={styles.formGroup}>
                  <label>Service</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option value="">Select service</option>
                    {serviceOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label>Budget</label>
                  <input
                    type="text"
                    name="budget"
                    placeholder="e.g. ₹10,000"
                    value={formData.budget}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Lead Source</label>
                  <select
                    name="source"
                    value={formData.source}
                    onChange={handleChange}
                  >
                    {sourceOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label>Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    {statusOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            {/* Assignment and Conversion */}
            <section className={styles.section}>
              <div className={styles.sectionTitle}>
                <UserRound size={17} />
                <h3>Assignment & Conversion</h3>
              </div>

              <div className={styles.grid2}>
                <div className={styles.formGroup}>
                  <label>Assigned To</label>
                  <select
                    name="assignedTo"
                    value={formData.assignedTo}
                    onChange={handleChange}
                  >
                    {!currentLead.assignedTo && (
                      <option value="">Unassigned</option>
                    )}
                    {users
                      .filter((user) => user.isActive !== false)
                      .map((user) => (
                        <option key={user._id} value={user._id}>
                          {user.name} ({user.role})
                        </option>
                      ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label>Profit (₹)</label>
                  <input
                    type="number"
                    name="profit"
                    min="0"
                    placeholder="Enter profit"
                    value={formData.profit}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Converted Date</label>
                  <input
                    type="date"
                    name="convertedAt"
                    value={formData.convertedAt}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <p className={styles.helperText}>
                Set the converted date and profit when the lead is converted.
              </p>
            </section>

            {/* Remarks */}
            <section className={styles.section}>
              <div className={styles.sectionTitle}>
                <Briefcase size={17} />
                <h3>Remarks</h3>
              </div>

              <div className={styles.formGroup}>
                <label>Remark / Notes</label>
                <textarea
                  name="remark"
                  rows={4}
                  placeholder="Add notes about this lead..."
                  value={formData.remark}
                  onChange={handleChange}
                />
              </div>
            </section>
          </div>

          <div className={styles.footer}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 size={17} className={styles.spinner} />
                  Updating...
                </>
              ) : (
                <>
                  <Save size={17} />
                  Update Lead
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
