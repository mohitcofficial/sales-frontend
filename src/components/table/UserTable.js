"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  UsersRound,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  LoaderCircle,
  Mail,
  Phone,
  Eye,
} from "lucide-react";
import toast from "react-hot-toast";

import styles from "../../app/(crm)/users/page.module.css";
import UpdateUserModal from "@/components/modals/UpdateUserModal";
import ViewUserModal from "../modals/ViewUserModal";
import AdminApiServices from "@/services/api/Admin.api.services";

const PAGE_SIZE = 10;

const getInitials = (name = "") => {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
};

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getRoleLabel = (role = "") => {
  return role
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

export default function UserTable({ users = [], loading = false, fetchUsers }) {
  const router = useRouter();

  const [currentPage, setCurrentPage] = useState(1);
  const [currentUser, setCurrentUser] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [deletingUser, setDeletingUser] = useState(null);

  // Pagination
  const totalPages = Math.ceil(users.length / PAGE_SIZE);

  const paginatedUsers = users.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  // Delete User
  const handleDelete = async (user) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${user.name}?`,
    );

    if (!confirmed) return;

    try {
      setDeletingUser(user._id);

      await AdminApiServices.deleteUser(user._id);

      toast.success("User deleted successfully");

      // Refresh users from parent
      await fetchUsers();

      // Adjust page if last user on current page was deleted
      if (paginatedUsers.length === 1 && currentPage > 1) {
        setCurrentPage((prev) => prev - 1);
      }
    } catch (error) {
      console.error("Delete user error:", error);

      toast.error(error?.response?.data?.message || "Unable to delete user");
    } finally {
      setDeletingUser(null);
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(Math.min(Math.max(page, 1), totalPages));
  };

  const handleView = (user) => {
    setCurrentUser(user);
    setOpenModal(1);
  };
  const handleEdit = (user) => {
    setCurrentUser(user);
    setOpenModal(2);
  };

  const onClose = () => {
    setOpenModal(null);
    setCurrentUser(null);
  };

  return (
    <div className={styles.tableCard}>
      {/* Edit User Modal */}
      {openModal === 1 && currentUser && (
        <ViewUserModal currentUser={currentUser} onClose={onClose} />
      )}
      {openModal === 2 && currentUser && (
        <UpdateUserModal
          currentUser={currentUser}
          onClose={onClose}
          fetchAllUsers={fetchUsers}
        />
      )}

      {/* Section Header */}
      <div className={styles.cardHeading}>
        <div>
          <h2>User Records</h2>
          <p>
            Showing {paginatedUsers.length} of {users.length} users
          </p>
        </div>
      </div>

      {/* Loading */}
      {loading ? (
        <div className={styles.loadingState}>
          <LoaderCircle size={28} className={styles.spinner} />
          <p>Loading users...</p>
        </div>
      ) : users.length === 0 ? (
        /* Empty State */
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            <UsersRound size={27} />
          </div>

          <h3>No users found</h3>

          <p>No users match your current search or filters.</p>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Joined Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {paginatedUsers.map((user) => (
                  <tr key={user._id}>
                    <td>
                      <div className={styles.userInfo}>
                        <div className={styles.avatar}>
                          {getInitials(user.name)}
                        </div>

                        <span className={styles.userName}>
                          {user.name || "Unnamed User"}
                        </span>
                      </div>
                    </td>

                    <td>{user.phone || "—"}</td>

                    <td>{user.email || "—"}</td>

                    <td>
                      <span className={styles.roleBadge}>
                        <ShieldCheck size={13} />
                        {getRoleLabel(user.role || "user")}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`${styles.statusBadge} ${
                          user.isActive !== false
                            ? styles.activeStatus
                            : styles.inactiveStatus
                        }`}
                      >
                        <span className={styles.statusDot} />

                        {user.isActive !== false ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td>{formatDate(user.createdAt)}</td>

                    <td>
                      <div className={styles.actionButtons}>
                        <button
                          type="button"
                          title="View User"
                          className={`${styles.actionButton} ${styles.viewAction}`}
                          onClick={() => handleView(user)}
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          type="button"
                          title="Edit User"
                          className={`${styles.actionButton} ${styles.editAction}`}
                          onClick={() => handleEdit(user)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          title="Delete User"
                          disabled={deletingUser === user._id}
                          className={`${styles.actionButton} ${styles.deleteAction}`}
                          onClick={() => handleDelete(user)}
                        >
                          {deletingUser === user._id ? (
                            <LoaderCircle
                              size={16}
                              className={styles.spinner}
                            />
                          ) : (
                            <Trash2 size={16} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile User Cards */}
          <div className={styles.mobileUsers}>
            {paginatedUsers.map((user) => (
              <div className={styles.mobileUserCard} key={user._id}>
                <div className={styles.mobileUserTop}>
                  <div className={styles.userInfo}>
                    <div className={styles.avatar}>
                      {getInitials(user.name)}
                    </div>

                    <div className={styles.mobileUserIdentity}>
                      <strong>{user.name || "Unnamed User"}</strong>

                      <span>{getRoleLabel(user.role || "user")}</span>
                    </div>
                  </div>

                  <span
                    className={`${styles.statusBadge} ${
                      user.isActive !== false
                        ? styles.activeStatus
                        : styles.inactiveStatus
                    }`}
                  >
                    <span className={styles.statusDot} />

                    {user.isActive !== false ? "Active" : "Inactive"}
                  </span>
                </div>

                <div className={styles.mobileUserDetails}>
                  <div>
                    <Mail size={14} />
                    <span>{user.email || "—"}</span>
                  </div>

                  <div>
                    <Phone size={14} />
                    <span>{user.phone || "—"}</span>
                  </div>

                  <div>
                    <span className={styles.joinedLabel}>
                      Joined: {formatDate(user.createdAt)}
                    </span>
                  </div>
                </div>

                <div className={styles.mobileActions}>
                  <button type="button" onClick={() => handleEdit(user)}>
                    <Pencil size={15} />
                    Edit
                  </button>

                  <button
                    type="button"
                    disabled={deletingUser === user._id}
                    className={styles.mobileDelete}
                    onClick={() => handleDelete(user)}
                  >
                    <Trash2 size={15} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className={styles.pagination}>
            <p>
              Showing{" "}
              <strong>
                {(currentPage - 1) * PAGE_SIZE + 1}
                {" - "}
                {(currentPage - 1) * PAGE_SIZE + paginatedUsers.length}
              </strong>{" "}
              of <strong>{users.length}</strong> users
            </p>

            <div className={styles.paginationControls}>
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                title="Previous page"
              >
                <ChevronLeft size={17} />
              </button>

              <span>
                {currentPage} / {totalPages}
              </span>

              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                title="Next page"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
