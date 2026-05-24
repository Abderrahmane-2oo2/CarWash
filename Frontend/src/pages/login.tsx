import React, { useState, useEffect } from "react";
import api from "../axios";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 80);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const url = isRegister ? "/api/register" : "/api/login";
      const payload = isRegister ? { name, email, password } : { email, password };

      const res = await api.post(url, payload);

      if (!res.data?.token) throw new Error("No token returned.");

      localStorage.setItem("auth_token", res.data.token);
      navigate("/home");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #020d1f 0%, #041228 40%, #071a35 100%)",
        fontFamily: "'Cormorant Garamond', Georgia, serif",
      }}
    >
      {/* Ambient orbs */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <div
          className="absolute rounded-full opacity-10 blur-3xl"
          style={{
            width: 500,
            height: 500,
            top: "-15%",
            left: "-10%",
            background: "radial-gradient(circle, #c9a84c 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute rounded-full opacity-10 blur-3xl"
          style={{
            width: 400,
            height: 400,
            bottom: "-10%",
            right: "-5%",
            background: "radial-gradient(circle, #1a4a8a 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute opacity-5"
          style={{
            width: "200%",
            height: 1,
            background: "linear-gradient(90deg, transparent, #c9a84c, transparent)",
            top: "45%",
            left: "-50%",
            transform: "rotate(-8deg)",
          }}
        />
      </div>

      {/* Card */}
      <div
        className={`relative z-10 w-full max-w-md mx-4 rounded-2xl p-10 transition-all duration-700 ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
        style={{
          background: "linear-gradient(145deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
          border: "1px solid rgba(201,168,76,0.25)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(201,168,76,0.1)",
        }}
      >
        {/* Corner accent */}
        <div
          className="absolute top-0 right-0 w-20 h-20 opacity-20 rounded-tr-2xl pointer-events-none"
          style={{ background: "linear-gradient(225deg, #c9a84c 0%, transparent 60%)" }}
        />

        {/* Header */}
        <div className="text-center mb-10">
          <p
            className="tracking-[0.35em] text-xs mb-3 uppercase"
            style={{ color: "#c9a84c", fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
          >
            Premium Detailing & Care
          </p>
          <h1
            className="text-5xl font-light mb-1"
            style={{ color: "#f0e6c8", letterSpacing: "0.04em" }}
          >
            Car
            <span
              className="italic"
              style={{ color: "#c9a84c", textShadow: "0 0 40px rgba(201,168,76,0.3)" }}
            >
              Wash
            </span>
          </h1>
          {/* Gold divider */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-10 opacity-40" style={{ background: "#c9a84c" }} />
            <svg width="10" height="10" viewBox="0 0 14 14" fill="none">
              <rect x="7" y="0.5" width="9" height="9" transform="rotate(45 7 0.5)" fill="#c9a84c" opacity="0.8" />
            </svg>
            <div className="h-px w-10 opacity-40" style={{ background: "#c9a84c" }} />
          </div>
          <p
            className="mt-3 text-xs tracking-widest opacity-60"
            style={{ color: "#c8d8f0", fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
          >
            {isRegister ? "Create your account" : "Welcome back"}
          </p>
        </div>

        {/* Toggle */}
        <div
          className="flex mb-8 rounded-xl overflow-hidden"
          style={{ border: "1px solid rgba(201,168,76,0.25)" }}
        >
          {["Login", "Register"].map((label, i) => {
            const active = i === 0 ? !isRegister : isRegister;
            return (
              <button
                key={label}
                onClick={() => { setIsRegister(i === 1); setError(null); }}
                className="flex-1 py-2.5 text-xs font-semibold transition-all duration-300"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  letterSpacing: "0.15em",
                  background: active
                    ? "linear-gradient(135deg, #c9a84c, #e2c97e)"
                    : "transparent",
                  color: active ? "#020d1f" : "#c9a84c",
                }}
              >
                {label.toUpperCase()}
              </button>
            );
          })}
        </div>

        {/* Error */}
        {error && (
          <div
            className="mb-6 text-xs px-4 py-3 rounded-lg"
            style={{
              background: "rgba(180,40,40,0.12)",
              border: "1px solid rgba(220,60,60,0.35)",
              color: "#f87171",
              fontFamily: "'Montserrat', sans-serif",
            }}
          >
            {error}
          </div>
        )}

        {/* Form */}
        <div className="flex flex-col gap-4">
          {isRegister && (
            <div className="relative">
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-3.5 rounded-lg text-sm outline-none transition-all duration-300"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(201,168,76,0.2)",
                  color: "#f0e6c8",
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "0.8rem",
                }}
                onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.7)")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.2)")}
              />
            </div>
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3.5 rounded-lg text-sm outline-none transition-all duration-300"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(201,168,76,0.2)",
              color: "#f0e6c8",
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "0.8rem",
            }}
            onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.7)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.2)")}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3.5 rounded-lg text-sm outline-none transition-all duration-300"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(201,168,76,0.2)",
              color: "#f0e6c8",
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "0.8rem",
            }}
            onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.7)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.2)")}
          />

          <button
            type="submit"
            disabled={loading}
            onClick={handleSubmit}
            className="mt-2 py-3.5 rounded-lg font-semibold text-xs tracking-[0.2em] uppercase transition-all duration-300"
            style={{
              background: loading
                ? "rgba(201,168,76,0.4)"
                : "linear-gradient(135deg, #c9a84c 0%, #e2c97e 50%, #c9a84c 100%)",
              color: "#020d1f",
              fontFamily: "'Montserrat', sans-serif",
              boxShadow: loading ? "none" : "0 4px 24px rgba(201,168,76,0.25)",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Please wait..." : isRegister ? "Create Account" : "Sign In"}
          </button>
        </div>

        {/* Bottom gold line */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px rounded-b-2xl"
          style={{ background: "linear-gradient(90deg, transparent, #c9a84c, transparent)", opacity: 0.4 }}
        />
      </div>
    </div>
  );
};

export default Login;