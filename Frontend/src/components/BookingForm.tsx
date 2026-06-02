import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Service, Booking } from "../types";
import api from "../axios";

interface Props {
  service: Service;
}

function BookingForm({ service }: Props) {
  const navigate = useNavigate();
  const [form, setForm] = useState<Booking>({
    name: "",
    phone: "",
    date: "",
    service_id: service.id,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await api.post("/api/bookings", form);
      navigate("/confirmation", { state: { booking: res.data, service } });
    } catch (err: any) {
      setError(err?.response?.data?.message || "Error booking service.");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: "name", placeholder: "Your Name", type: "text" },
    { name: "phone", placeholder: "Phone Number", type: "tel" },
    { name: "date", placeholder: "Select Date", type: "date" },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <p
          className="tracking-[0.35em] text-xs mb-2 uppercase"
          style={{ color: "#c9a84c", fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
        >
          Selected Service
        </p>
        <h2
          className="text-3xl font-light"
          style={{ color: "#f0e6c8", fontFamily: "'Cormorant Garamond', Georgia, serif", letterSpacing: "0.04em" }}
        >
          {service.name}
          <span
            className="ml-3 text-lg italic"
            style={{ color: "#c9a84c" }}
          >
            — {service.price} MAD
          </span>
        </h2>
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
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {fields.map(({ name, placeholder, type }) => (
          <div key={name} className="flex flex-col gap-1">
            <label
              className="text-xs uppercase tracking-widest opacity-50"
              style={{ color: "#c9a84c", fontFamily: "'Montserrat', sans-serif" }}
            >
              {placeholder}
            </label>
            <input
              type={type}
              name={name}
              placeholder={placeholder}
              value={(form as any)[name]}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all duration-300"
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
        ))}
      </div>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="px-10 py-3.5 rounded-lg font-semibold text-xs tracking-[0.2em] uppercase transition-all duration-300"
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
        {loading ? "Confirming..." : "Confirm Booking"}
      </button>
    </div>
  );
}

export default BookingForm;