import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import type { Booking, Service } from "../types";

function BookingConfirmation() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const booking: Booking = state?.booking;
  const service: Service = state?.service;
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!booking || !service) { navigate("/home"); return; }
    setTimeout(() => setLoaded(true), 80);
  }, []);

  if (!booking || !service) return null;

  const details = [
    { label: "Service", value: service.name },
    { label: "Price", value: `${service.price} DH` },
    { label: "Name", value: booking.name },
    { label: "Phone", value: booking.phone },
    { label: "Date", value: booking.date },
  ];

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
            width: 500, height: 500, top: "-15%", left: "-10%",
            background: "radial-gradient(circle, #c9a84c 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute rounded-full opacity-10 blur-3xl"
          style={{
            width: 400, height: 400, bottom: "-10%", right: "-5%",
            background: "radial-gradient(circle, #1a4a8a 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute opacity-5"
          style={{
            width: "200%", height: 1,
            background: "linear-gradient(90deg, transparent, #c9a84c, transparent)",
            top: "45%", left: "-50%", transform: "rotate(-8deg)",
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
            Booking Confirmed
          </p>

          {/* Checkmark icon */}
          <div
            className="mx-auto mb-4 flex items-center justify-center rounded-full"
            style={{
              width: 64, height: 64,
              background: "rgba(201,168,76,0.08)",
              border: "1px solid rgba(201,168,76,0.3)",
              boxShadow: "0 0 30px rgba(201,168,76,0.12)",
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <h1
            className="text-4xl font-light mb-1"
            style={{ color: "#f0e6c8", letterSpacing: "0.04em" }}
          >
            Thank
            <span
              className="italic ml-2"
              style={{ color: "#c9a84c", textShadow: "0 0 40px rgba(201,168,76,0.3)" }}
            >
              You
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
            Your appointment is reserved
          </p>
        </div>

        {/* Details */}
        <div className="flex flex-col gap-3 mb-8">
          {details.map(({ label, value }, i) => (
            <div
              key={i}
              className="flex items-center justify-between px-4 py-3 rounded-lg"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(201,168,76,0.12)",
              }}
            >
              <span
                className="text-xs uppercase tracking-widest opacity-60"
                style={{ color: "#c9a84c", fontFamily: "'Montserrat', sans-serif" }}
              >
                {label}
              </span>
              <span
                className="text-sm"
                style={{ color: "#f0e6c8", fontFamily: "'Montserrat', sans-serif", fontWeight: 400 }}
              >
                {value}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate("/home")}
          className="w-full py-3.5 rounded-lg font-semibold text-xs tracking-[0.2em] uppercase transition-all duration-300"
          style={{
            background: "linear-gradient(135deg, #c9a84c 0%, #e2c97e 50%, #c9a84c 100%)",
            color: "#020d1f",
            fontFamily: "'Montserrat', sans-serif",
            boxShadow: "0 4px 24px rgba(201,168,76,0.25)",
          }}
        >
          Back to Services
        </button>

        {/* Bottom gold line */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px rounded-b-2xl"
          style={{ background: "linear-gradient(90deg, transparent, #c9a84c, transparent)", opacity: 0.4 }}
        />
      </div>
    </div>
  );
}

export default BookingConfirmation;