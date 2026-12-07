"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { ArrowLeft, Save, X } from "lucide-react";

import toast from "react-hot-toast";

import LeadApiServices from "@/services/api/Lead.api.services";
import QuotationApiServices from "@/services/api/Quotation.api.services";

import styles from "./page.module.css";

import QuotationInformation from "./components/QuotationInformation";
import LeadInformation from "./components/LeadInformation";
import NotesTerms from "./components/NotesTerms";
import QuotationItems from "./components/QuotationItems";
import PriceSummary from "./components/PriceSummary";

import {
  createInitialForm,
  createEmptyItem,
  calculateItemTotal,
  calculateQuotation,
} from "./utils/quotation.utils";
import Link from "next/link";

export default function CreateQuotationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlLeadId = searchParams.get("leadId");

  const [form, setForm] = useState(createInitialForm);
  const [saving, setSaving] = useState(false);

  // Lead states
  const [leadSearch, setLeadSearch] = useState(urlLeadId || "");
  const [leadSearching, setLeadSearching] = useState(false);
  const [leadValid, setLeadValid] = useState(null);
  const [selectedLead, setSelectedLead] = useState(null);

  // Update quotation fields
  const updateField = (name, value) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Update individual quotation item
  const updateItem = (index, name, value) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.map((item, i) =>
        i === index ? { ...item, [name]: value } : item,
      ),
    }));
  };

  // Add item
  const addItem = () => {
    setForm((prev) => ({
      ...prev,
      items: [...prev.items, createEmptyItem()],
    }));
  };

  // Remove item
  const removeItem = (index) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));
  };

  // Calculate quotation totals
  const calculations = useMemo(
    () => calculateQuotation(form.items, form.taxMode),
    [form.items, form.taxMode],
  );

  // Lead ID verification
  useEffect(() => {
    const leadID = leadSearch.trim();

    let cancelled = false;

    if (!leadID) {
      setLeadValid(null);
      setSelectedLead(null);
      setLeadSearching(false);

      setForm((prev) => ({
        ...prev,
        leadId: "",
      }));

      return;
    }

    setLeadValid(null);
    setSelectedLead(null);
    setLeadSearching(false);

    setForm((prev) => ({
      ...prev,
      leadId: "",
    }));

    const timer = setTimeout(async () => {
      if (cancelled) return;

      try {
        setLeadSearching(true);

        const response = await LeadApiServices.getLeadByID(leadID);

        if (cancelled) return;

        if (response?.lead) {
          setSelectedLead(response.lead);
          setLeadValid(true);

          setForm((prev) => ({
            ...prev,
            leadId: response.lead._id,
          }));
        } else {
          setLeadValid(false);
        }
      } catch (error) {
        if (cancelled) return;

        console.error("Lead search error:", error);
        setLeadValid(false);
      } finally {
        if (!cancelled) {
          setLeadSearching(false);
        }
      }
    }, 500);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [leadSearch]);

  // Form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.validUntil) {
      toast.error("Please select quotation validity date.");
      return;
    }

    if (!form.items.length) {
      toast.error("Please add at least one quotation item.");
      return;
    }

    for (const [index, item] of form.items.entries()) {
      if (!item.stateName.trim() || !item.cityName.trim() || !item.service) {
        toast.error(
          `Please complete State, City and Service in item ${index + 1}.`,
        );
        return;
      }

      if (
        Number(item.unitPrice) < 0 ||
        Number(item.quantity) < 1 ||
        Number(item.discount) < 0 ||
        Number(item.taxRate) < 0
      ) {
        toast.error(`Invalid pricing details in item ${index + 1}.`);
        return;
      }

      if (item.discountType === "percentage" && Number(item.discount) > 100) {
        toast.error(`Discount cannot exceed 100% in item ${index + 1}.`);
        return;
      }
    }

    const payload = {
      ...form,

      items: form.items.map((item) => {
        const result = calculateItemTotal(item, form.taxMode);

        return {
          ...item,
          duration: Number(item.duration) || 12,
          quantity: Number(item.quantity) || 1,
          unitPrice: Number(item.unitPrice) || 0,
          discount: Number(item.discount) || 0,
          taxRate: Number(item.taxRate) || 0,

          taxableAmount: result.taxableAmount,
          taxAmount: result.taxAmount,
          total: result.total,
        };
      }),

      ...calculations,
    };

    try {
      setSaving(true);

      await QuotationApiServices.createQuotation(payload);

      toast.success("Quotation created successfully!");

      router.push("/quotations");
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* PAGE HEADER */}
      <div className={styles.pageHeader}>
        <div className={styles.headerLeft}>
          <button
            className={styles.backButton}
            type="button"
            onClick={() => router.back()}
          >
            <ArrowLeft size={19} />
          </button>

          <div>
            <h1>Create Quotation</h1>
            <p>Create and manage a new customer quotation</p>
          </div>
        </div>

        <div className={styles.headerActions}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={() => router.push("/quotations")}
          >
            <X size={16} />
            Cancel
          </button>

          <button
            type="button"
            className={styles.saveButton}
            onClick={() =>
              document.getElementById("quotation-form").requestSubmit()
            }
            disabled={saving}
          >
            <Save size={16} />

            {saving ? "Saving..." : "Create Quotation"}
          </button>
        </div>
      </div>

      {/* MAIN FORM */}
      <form
        id="quotation-form"
        onSubmit={handleSubmit}
        className={styles.mainLayout}
      >
        {/* LEFT COLUMN */}
        <div className={styles.leftColumn}>
          <QuotationInformation form={form} updateField={updateField} />

          <LeadInformation
            leadSearch={leadSearch}
            setLeadSearch={setLeadSearch}
            leadSearching={leadSearching}
            leadValid={leadValid}
            selectedLead={selectedLead}
          />

          <NotesTerms form={form} updateField={updateField} />
        </div>

        {/* RIGHT COLUMN */}
        <div className={styles.rightColumn}>
          <QuotationItems
            form={form}
            updateItem={updateItem}
            addItem={addItem}
            removeItem={removeItem}
          />

          <PriceSummary
            form={form}
            updateField={updateField}
            calculations={calculations}
          />

          {/* BOTTOM ACTIONS */}
          <div className={styles.bottomActions}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={() => router.push("/quotations")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className={styles.saveButton}
              disabled={saving}
            >
              <Save size={16} />

              {saving ? "Creating..." : "Create Quotation"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
