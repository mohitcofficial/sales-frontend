"use client";

import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

import classes from "./Header.module.css";
import AdminApiServices from "@/services/api/Admin.api.services";

import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Bell, Person } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";
import { roleMap } from "@/data/Maps";

function Header() {
  const router = useRouter();
  const { user } = useAuth();

  const [profileOpen, setProfileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleProfile = () => {
    setProfileOpen(false);
    // router.push("/profile");
    toast("Under maintainance !");
  };

  const handleLogout = async () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");

    if (!confirmLogout) return;

    try {
      setLoggingOut(true);

      const data = await AdminApiServices.logout();

      toast.success(data?.message || "Logged out successfully!");

      setProfileOpen(false);
      router.push("/login");
    } catch (error) {
      console.error(error);
      toast.error("Something Went Wrong!");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <nav className={classes.container}>
      {/* Left section */}
      <div className={classes.leftSection} />

      {/* Center logo */}
      <div className={classes.logo}>
        <span className={classes.first}>Virtual</span>
        <span className={classes.second}>xcel</span>
      </div>

      {/* Right profile section */}
      <div className={classes.rightSection}>
        <div
          onClick={() => toast("Under Maintance !")}
          className={classes.bellIcon}
        >
          <Bell size={20} />
          <span className={classes.bellCount}>2</span>
        </div>
        <div className={classes.divider}></div>
        <div className={classes.profileWrapper} ref={dropdownRef}>
          <button
            type="button"
            className={`${classes.profileButton} ${
              profileOpen ? classes.profileActive : ""
            }`}
            onClick={() => setProfileOpen((prev) => !prev)}
            aria-expanded={profileOpen}
            aria-haspopup="menu"
            aria-label="Open profile menu"
          >
            <span className={classes.avatar}>
              {user?.profileImage ? (
                <Image src={user.profileImage} alt={user.name} />
              ) : (
                user?.name
                  ?.trim()
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((word) => word[0]?.toUpperCase())
                  .join("") || "AS"
              )}
            </span>

            <span className={classes.profileLabel}>{user?.name}</span>

            <KeyboardArrowDownIcon
              className={`${classes.arrow} ${
                profileOpen ? classes.arrowOpen : ""
              }`}
            />
          </button>

          {profileOpen && (
            <div className={classes.dropdown} role="menu">
              <div className={classes.dropdownHeader}>
                <div className={classes.dropdownAvatar}>
                  <AccountCircleOutlinedIcon />
                </div>

                <div className={classes.dropdownUser}>
                  <p>
                    {user.name} ({roleMap[user.role]})
                  </p>
                  <span>Manage Your Profile</span>
                </div>
              </div>

              <div className={classes.dropdownDivider} />

              <button
                type="button"
                className={classes.dropdownItem}
                onClick={handleProfile}
                role="menuitem"
              >
                <Person />
                <span>My Profile</span>
              </button>

              <button
                type="button"
                className={`${classes.dropdownItem} ${classes.logoutItem}`}
                onClick={handleLogout}
                disabled={loggingOut}
                role="menuitem"
              >
                <LogoutIcon />
                <span>{loggingOut ? "Logging out..." : "Logout"}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Header;
