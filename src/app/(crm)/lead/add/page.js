"use client";

import {
  ArrowLeft,
  BriefcaseBusiness,
  FileText,
  LoaderCircle,
  RotateCcw,
  Save,
  Settings2,
  UserPlus,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import LeadApiServices from "@/services/api/Lead.api.services";
import styles from "./page.module.css";
import AdminApiServices from "@/services/api/Admin.api.services";
import { useAuth } from "@/context/AuthContext";

const initialForm = {
  name: "",
  phoneNumber: "",
  email: "",
  service: "",
  location: "",
  budget: "",
  source: "mail",
  status: "new",
  assignedTo: "",
  profit: 0,
  remark: "",
};

const serviceOptions = [
  { value: "gst_registration", label: "GST Registration" },
  { value: "business_registration", label: "Business Registration" },
  { value: "mailing_address", label: "Mailing Address" },
  { value: "collaboration", label: "Collaboration" },
  { value: "coworking", label: "Coworking Space" },
];

const sourceOptions = [
  { value: "mail", label: "Mail" },
  { value: "call", label: "Call" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "meta", label: "Meta Ads" },
  { value: "referral", label: "Referral" },
];

const statusOptions = [
  { value: "new", label: "New" },
  { value: "interested", label: "Interested" },
  { value: "not_interested", label: "Not Interested" },
  { value: "unreachable", label: "Unreachable" },
  { value: "converted", label: "Converted" },
];

export default function AddLeadPage() {
  const router = useRouter();
  const { user } = useAuth();

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: name === "profit" ? value : value,
    }));
  };

  const handleReset = () => {
    setForm(initialForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      return toast.error("Please enter the lead name");
    }

    if (!form.phoneNumber.trim()) {
      return toast.error("Please enter the phone number");
    }

    if (!/^[0-9]{10,15}$/.test(form.phoneNumber.replace(/[\s+-]/g, ""))) {
      return toast.error("Please enter a valid phone number");
    }

    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      return toast.error("Please enter a valid email address");
    }

    if (form.profit !== "" && Number(form.profit) < 0) {
      return toast.error("Profit cannot be negative");
    }

    const payload = {
      ...form,
      name: form.name.trim(),
      phoneNumber: form.phoneNumber.trim(),
      email: form.email.trim().toLowerCase(),
      location: form.location.trim(),
      budget: form.budget.trim(),
      remark: form.remark.trim(),
      profit: Number(form.profit) || 0,
      assignedTo: user._id,
    };

    setLoading(true);

    try {
      await LeadApiServices.createLead(payload);

      toast.success("Lead created successfully!");
      router.push("/leads");
    } catch (error) {
      console.error("Create lead error:", error);

      toast.error(
        error?.response?.data?.message ||
          "Failed to create lead. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Page Header */}
        <div className={styles.pageHeader}>
          <div className={styles.headerLeft}>
            <Link href="/leads" className={styles.backButton}>
              <ArrowLeft size={17} />
            </Link>

            <div>
              <h1>Create New Lead</h1>
              <p>Add a new prospect to your CRM database.</p>
            </div>
          </div>

          <div className={styles.headerBadge}>
            <UserPlus size={15} />
            <span>New Lead</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          {/* Personal Information */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <UserRound size={19} />
              </div>

              <div>
                <h2>Personal Information</h2>
                <p>Basic contact details of the prospect.</p>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.field}>
                <label htmlFor="name">
                  Full Name <span>*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter full name"
                  value={form.name}
                  onChange={handleChange}
                  maxLength={100}
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="phoneNumber">
                  Phone Number <span>*</span>
                </label>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  placeholder="Enter phone number"
                  value={form.phoneNumber}
                  onChange={handleChange}
                  maxLength={16}
                  required
                />
              </div>

              <div className={`${styles.field} ${styles.fullWidth}`}>
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="example@company.com"
                  value={form.email}
                  onChange={handleChange}
                  maxLength={150}
                />
              </div>
            </div>
          </section>

          {/* Lead Requirements */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <BriefcaseBusiness size={19} />
              </div>

              <div>
                <h2>Lead Requirements</h2>
                <p>Understand what the prospect is looking for.</p>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.field}>
                <label htmlFor="service">Required Service</label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                >
                  <option value="">Select service</option>
                  {serviceOptions.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="location">Preferred Location</label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  placeholder="e.g. Gurgaon, Noida, Delhi"
                  value={form.location}
                  onChange={handleChange}
                  maxLength={150}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="budget">Expected Budget</label>
                <input
                  id="budget"
                  name="budget"
                  type="text"
                  placeholder="e.g. ₹15,000 - ₹25,000"
                  value={form.budget}
                  onChange={handleChange}
                  maxLength={100}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="source">Lead Source</label>
                <select
                  id="source"
                  name="source"
                  value={form.source}
                  onChange={handleChange}
                >
                  {sourceOptions.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Lead Management */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <Settings2 size={19} />
              </div>

              <div>
                <h2>Lead Management</h2>
                <p>Set the lead status and assign ownership.</p>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.field}>
                <label htmlFor="status">Lead Status</label>
                <select
                  id="status"
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  {statusOptions.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* <div className={styles.field}>
                <label htmlFor="assignedTo">Assign To</label>
                <select
                  id="assignedTo"
                  name="assignedTo"
                  value={form.assignedTo}
                  onChange={handleChange}
                  disabled={employeesLoading}
                >
                  <option value="">
                    {employeesLoading ? "Loading employees..." : "Unassigned"}
                  </option>

                  {employees.map((employee) => (
                    <option key={employee._id} value={employee._id}>
                      {employee.name}
                    </option>
                  ))}
                </select>
              </div> */}

              <div className={styles.field}>
                <label htmlFor="profit">Profit (₹)</label>
                <input
                  id="profit"
                  name="profit"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Enter profit"
                  value={form.profit}
                  onChange={handleChange}
                />
                <small>Keep zero for leads that have not converted.</small>
              </div>
            </div>
          </section>

          {/* Remarks */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>
                <FileText size={19} />
              </div>

              <div>
                <h2>Additional Remarks</h2>
                <p>Add any important information about this lead.</p>
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="remark">Remarks / Notes</label>
              <textarea
                id="remark"
                name="remark"
                rows={4}
                placeholder="Enter additional details, requirements or any other important notes..."
                value={form.remark}
                onChange={handleChange}
                maxLength={2000}
              />
              <div className={styles.characterCount}>
                {form.remark.length}/2000
              </div>
            </div>
          </section>

          {/* Form Actions */}
          <div className={styles.formFooter}>
            <p>
              <span>*</span> Required fields
            </p>

            <div className={styles.footerActions}>
              <button
                type="button"
                className={styles.resetButton}
                onClick={handleReset}
                disabled={loading}
              >
                <RotateCcw size={16} />
                Reset
              </button>

              <button
                type="submit"
                className={styles.submitButton}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <LoaderCircle className={styles.spinner} size={17} />
                    Creating...
                  </>
                ) : (
                  <>
                    <Save size={17} />
                    Create Lead
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
