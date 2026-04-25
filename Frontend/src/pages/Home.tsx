import { useState, useEffect } from "react";
import ServiceCard from "../components/ServiceCard";
import BookingForm from "../components/BookingForm";
import type { Service } from "../types";

function Home() {
  const [services, setServices] = useState<Service[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/services")
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch((err) => console.error("Error fetching services:", err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        🚗 Car Wash Services
      </h1>

      <div className="grid md:grid-cols-3 gap-4">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onSelect={setSelectedService}
          />
        ))}
      </div>

      {selectedService && (
        <BookingForm service={selectedService} />
      )}
    </div>
  );
}

export default Home;