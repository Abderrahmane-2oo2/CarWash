import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Service, Booking } from "../types";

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    fetch("http://127.0.0.1:8000/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
      },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then((data) => {
        navigate("/confirmation", { state: { booking: data, service } });
      })
      .catch((err) => {
        alert("Error booking service");
        console.error(err);
      });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md mt-6 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">
        Book: {service.name}
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <button className="bg-green-500 text-white py-2 rounded-xl hover:bg-green-600">
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

export default BookingForm;