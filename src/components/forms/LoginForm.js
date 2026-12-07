"use client";
import UserApiServices from "@/services/api/User.api.services";
import Loader from "@/utils/Loader";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import classes from "./LoginForm.module.css";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuth();
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (email.length === 0 || password.length === 0) {
      toast("Fill both fields!", {
        icon: "⚠",
      });
      return;
    }
    const body = {
      email,
      password,
    };
    setLoading(true);
    try {
      const data = await UserApiServices.login(body);
      setUser(data.user);
      toast.success(data?.message);
      router.replace("/dashboard");
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Something Went Wrong !");
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      {loading && <Loader />}
      <form className={classes.form} onSubmit={handleLogin}>
        <p className={classes.formHeading}>Admin Panel</p>
        <input
          className={classes.input}
          type="text"
          placeholder="Enter the email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className={classes.input}
          type="password"
          value={password}
          placeholder="Enter the password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className={classes.loginButton} type="submit">
          Login
        </button>
      </form>
    </>
  );
}

export default LoginForm;
