import { sourceMap } from "@/data/Maps";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { UserRoundArrowLeft } from "lucide-react";
import Link from "next/link";
import classes from "./PaginatedTable.module.css";

export const statusOptions = [
  {
    value: "new",
    label: "New",
    bgColor: "#d7f4ff",
    color: "#01266b",
  },
  {
    value: "interested",
    label: "Interested",
    bgColor: "#ffeec4",
    color: "#a66a00",
  },
  {
    value: "not_interested",
    label: "Not Interested",
    bgColor: "#fff0ed",
    color: "#c44536",
  },
  {
    value: "unreachable",
    label: "Unreachable",
    bgColor: "#f0eff5",
    color: "#625b75",
  },
  {
    value: "converted",
    label: "Converted",
    bgColor: "#e2ffe8",
    color: "#13753f",
  },
];

function PaginatedTable({ data, handleDelete, handleAssignSelf }) {
  return (
    <table className={classes.table}>
      <thead className={classes.thead}>
        <tr>
          <th className={classes.th}>Name</th>
          <th className={classes.th}>Phone</th>
          <th className={classes.th}>Email</th>
          <th className={classes.th}>Status</th>
          <th className={classes.th}>Source</th>
          <th className={classes.th}>Location</th>
          <th className={classes.th}>Follow-Ups</th>
          <th className={classes.th}>Assigned</th>
          <th className={classes.th}>Date</th>
          <th className={classes.th}>Action</th>
        </tr>
      </thead>

      <tbody>
        {data.map((lead) => (
          <tr
            key={lead?._id}
            className={`${classes.tr} ${
              lead?.status === "new" ? classes.newLead : ""
            }`}
          >
            <td className={classes.td}>{lead?.name}</td>
            <td className={classes.td}>{lead?.phoneNumber}</td>
            <td className={classes.td}>{lead?.email}</td>
            <td className={classes.td}>
              {(() => {
                const status = statusOptions.find(
                  (item) => item.value === lead?.status,
                );

                return (
                  <span
                    className={classes.statusBadge}
                    style={{
                      backgroundColor: status?.bgColor || "#f1f1f1",
                      color: status?.color || "#555",
                    }}
                  >
                    {status?.label || lead?.status || "-"}
                  </span>
                );
              })()}
            </td>
            <td className={classes.td}>
              <span className={classes.statusBadge}>
                {sourceMap[lead?.source]}
              </span>
            </td>
            <td className={classes.td}>{lead?.location}</td>
            <td className={classes.td}>{lead?.followUps?.length}</td>
            <td className={classes.td}>{lead?.assignedTo?.name || "-"}</td>
            <td className={classes.td}>
              {new Date(lead?.createdAt).toLocaleString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              })}
            </td>
            <td className={`${classes.td} ${classes.flex}`}>
              <Link href={`/lead/${lead?._id}`} className="linkTag">
                <button className={classes.viewButton}>
                  <VisibilityIcon sx={{ fontSize: 20 }} />
                </button>
              </Link>
              {!lead.assignedTo && (
                <button
                  className={classes.editButton}
                  onClick={() => {
                    handleAssignSelf(lead?._id);
                  }}
                >
                  <UserRoundArrowLeft size={20} />
                </button>
              )}
              <button
                className={classes.deleteBtn}
                onClick={() => handleDelete(lead?._id)}
              >
                <DeleteIcon sx={{ fontSize: 20 }} />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default PaginatedTable;
