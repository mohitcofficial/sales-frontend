import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import toast from "react-hot-toast";
import styles from "./UpdateLeadDateModal.module.css";
import LeadApiServices from "@/services/api/Lead.api.services";

const UpdateLeadDateModal = ({ lead, onClose, fetchLead }) => {
  const [createdAt, setCreatedAt] = useState(
    lead?.createdAt ? new Date(lead.createdAt) : null,
  );
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!createdAt || isNaN(createdAt.getTime())) {
      return toast.error("Please select a valid date and time");
    }

    try {
      setLoading(true);

      await LeadApiServices.updateLeadDate(lead._id, {
        createdAt: createdAt.toISOString(),
      });

      toast.success("Lead creation date updated successfully");
      fetchLead();
      onClose();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update date");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h3>Update Lead Creation Date</h3>
          <button type="button" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label>Creation Date & Time</label>

            <DatePicker
              selected={createdAt}
              onChange={setCreatedAt}
              showTimeSelect
              timeIntervals={15}
              dateFormat="dd/MM/yyyy h:mm aa"
              placeholderText="Select date & time"
              maxDate={new Date()}
              className={styles.dateInput}
              wrapperClassName={styles.dateWrapper}
            />
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className={styles.saveBtn}
              disabled={loading || !createdAt}
            >
              {loading ? "Updating..." : "Update Date"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateLeadDateModal;
