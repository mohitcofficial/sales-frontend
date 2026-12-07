"use client";

import UserApiServices from "@/services/api/User.api.services";
import Loader from "@/utils/Loader";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Users,
  TrendingUp,
  Target,
} from "lucide-react";

import classes from "./LoginForm.module.css";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { setUser } = useAuth();
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast("Fill both fields!", {
        icon: "⚠",
      });
      return;
    }

    const body = {
      email: email.trim(),
      password,
    };

    setLoading(true);

    try {
      const data = await UserApiServices.login(body);

      setUser(data.user);

      toast.success(data?.message || "Login successful!");

      router.replace("/dashboard");
    } catch (error) {
      console.log(error);

      toast.error(error?.response?.data?.message || "Something Went Wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <Loader />}

      <main className={classes.loginPage}>
        <div className={classes.backgroundShape1} />
        <div className={classes.backgroundShape2} />

        <div className={classes.loginLayout}>
          {/* LEFT BRANDING SECTION */}
          <section className={classes.brandPanel}>
            <div className={classes.brandContent}>
              <div className={classes.brandLogo}>
                <span className={classes.brandFirst}>Virtual</span>
                <span className={classes.brandSecond}>xcel</span>
                <small>SALES CRM</small>
              </div>

              <div className={classes.brandMessage}>
                <span className={classes.eyebrow}>
                  <span className={classes.eyebrowDot} />
                  YOUR BUSINESS COMMAND CENTER
                </span>

                <h1>
                  Turn every
                  <br />
                  <span>lead into</span>
                  <br />
                  an opportunity.
                </h1>

                <p>
                  Manage your leads, track sales performance, monitor your team
                  and grow your business with one powerful platform.
                </p>
              </div>

              {/* CRM FEATURES */}
              <div className={classes.features}>
                <div className={classes.featureItem}>
                  <div className={classes.featureIcon}>
                    <Users size={19} />
                  </div>

                  <div>
                    <h3>Lead Management</h3>
                    <p>Stay on top of every opportunity</p>
                  </div>
                </div>

                <div className={classes.featureItem}>
                  <div className={classes.featureIcon}>
                    <TrendingUp size={19} />
                  </div>

                  <div>
                    <h3>Sales Analytics</h3>
                    <p>Make smarter business decisions</p>
                  </div>
                </div>

                <div className={classes.featureItem}>
                  <div className={classes.featureIcon}>
                    <Target size={19} />
                  </div>

                  <div>
                    <h3>Performance Tracking</h3>
                    <p>Measure progress and achieve targets</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={classes.brandFooter}>
              <span>© {new Date().getFullYear()} Virtualxcel</span>
              <span>Built for better business growth.</span>
            </div>
          </section>

          {/* RIGHT LOGIN SECTION */}
          <section className={classes.formPanel}>
            <div className={classes.loginCard}>
              {/* MOBILE LOGO */}
              <div className={classes.mobileLogo}>
                <span>Virtual</span>
                <span>xcel</span>
              </div>

              <div className={classes.welcomeIcon}>
                <LockKeyhole size={23} />
              </div>

              <div className={classes.formHeading}>
                <span>WELCOME BACK</span>

                <h2>Sign in to your account</h2>

                <p>
                  Enter your credentials to access your Sales CRM dashboard.
                </p>
              </div>

              <form onSubmit={handleLogin}>
                {/* EMAIL */}
                <div className={classes.formGroup}>
                  <label htmlFor="loginEmail">Email Address</label>

                  <div className={classes.inputWrapper}>
                    <Mail size={19} />

                    <input
                      id="loginEmail"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="username"
                      required
                    />
                  </div>
                </div>

                {/* PASSWORD */}
                <div className={classes.formGroup}>
                  <label htmlFor="loginPassword">Password</label>

                  <div className={classes.inputWrapper}>
                    <LockKeyhole size={19} />

                    <input
                      id="loginPassword"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                      required
                    />

                    <button
                      type="button"
                      className={classes.passwordToggle}
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>

                {/* LOGIN BUTTON */}
                <button
                  type="submit"
                  className={classes.loginButton}
                  disabled={loading}
                >
                  {loading ? (
                    <span className={classes.buttonLoader} />
                  ) : (
                    <>
                      Sign In
                      <ArrowRight size={19} />
                    </>
                  )}
                </button>
              </form>

              {/* SECURITY MESSAGE */}
              <div className={classes.securityNote}>
                <ShieldCheck size={17} />
                <span>Your account is protected and secure.</span>
              </div>
            </div>

            <div className={classes.mobileFooter}>
              © {new Date().getFullYear()} Virtualxcel. All rights reserved.
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default LoginForm;
