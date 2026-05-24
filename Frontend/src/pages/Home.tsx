import { useState, useEffect, useRef } from "react";
import ServiceCard from "../components/ServiceCard";
import BookingForm from "../components/BookingForm";
import type { Service } from "../types";

function Home() {
  const [services, setServices] = useState<Service[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [loaded, setLoaded] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/services")
      .then((res) => res.json())
      .then((data) => {
        setServices(data);
        setTimeout(() => setLoaded(true), 100);
      })
      .catch((err) => console.error("Error fetching services:", err));
  }, []);

  const handleSelect = (service: Service) => {
    setSelectedService(service);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <div
      className="min-h-screen relative overflow-x-hidden"
      style={{
        background: "linear-gradient(160deg, #020d1f 0%, #041228 40%, #071a35 100%)",
        fontFamily: "'Cormorant Garamond', Georgia, serif",
      }}
    >
      {/* Ambient background orbs */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
      >
        <div
          className="absolute rounded-full opacity-10 blur-3xl"
          style={{
            width: 600,
            height: 600,
            top: "-10%",
            left: "-10%",
            background: "radial-gradient(circle, #c9a84c 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute rounded-full opacity-10 blur-3xl"
          style={{
            width: 500,
            height: 500,
            bottom: "0%",
            right: "-5%",
            background: "radial-gradient(circle, #1a4a8a 0%, transparent 70%)",
          }}
        />
        {/* Thin diagonal rule */}
        <div
          className="absolute opacity-5"
          style={{
            width: "200%",
            height: 1,
            background: "linear-gradient(90deg, transparent, #c9a84c, transparent)",
            top: "38%",
            left: "-50%",
            transform: "rotate(-8deg)",
          }}
        />
      </div>

      {/* ── Header ── */}
      <header className="relative z-10 pt-16 pb-10 px-6 text-center">
        {/* Overline */}
        <p
          className="tracking-[0.35em] text-xs mb-4 uppercase"
          style={{ color: "#c9a84c", fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
        >
          Premium Detailing & Care
        </p>

        {/* Main title */}
        <h1
          className={`text-5xl md:text-7xl font-light mb-4 transition-all duration-1000 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ color: "#f0e6c8", letterSpacing: "0.04em", lineHeight: 1.1 }}
        >
          The Art of the
          <span
            className="block italic"
            style={{
              color: "#c9a84c",
              textShadow: "0 0 60px rgba(201,168,76,0.25)",
            }}
          >
            Clean Drive
          </span>
        </h1>

        {/* Gold divider */}
        <div className="flex items-center justify-center gap-3 mt-6 mb-2">
          <div className="h-px w-16 opacity-40" style={{ background: "#c9a84c" }} />
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect
              x="7"
              y="0.5"
              width="9"
              height="9"
              transform="rotate(45 7 0.5)"
              fill="#c9a84c"
              opacity="0.8"
            />
          </svg>
          <div className="h-px w-16 opacity-40" style={{ background: "#c9a84c" }} />
        </div>

        <p
          className="text-sm mt-4 max-w-md mx-auto leading-relaxed opacity-70"
          style={{ color: "#c8d8f0", fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
        >
          Choose a service. Book your slot. Leave with a vehicle that turns heads.
        </p>
      </header>

      {/* ── Service Cards ── */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.id}
              className={`transition-all duration-700 ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Wrapper card shell with gold border */}
              <div
                className="group relative rounded-2xl overflow-hidden cursor-pointer"
                style={{
                  background: "linear-gradient(145deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
                  border: selectedService?.id === service.id
                    ? "1px solid rgba(201,168,76,0.8)"
                    : "1px solid rgba(201,168,76,0.15)",
                  boxShadow: selectedService?.id === service.id
                    ? "0 0 30px rgba(201,168,76,0.15), inset 0 0 30px rgba(201,168,76,0.04)"
                    : "0 8px 32px rgba(0,0,0,0.4)",
                  transition: "border-color 0.3s, box-shadow 0.3s",
                }}
                onClick={() => handleSelect(service)}
              >
                {/* Corner accent */}
                <div
                  className="absolute top-0 right-0 w-16 h-16 opacity-30"
                  style={{
                    background: "linear-gradient(225deg, #c9a84c 0%, transparent 60%)",
                  }}
                />

                {/* ServiceCard renders inside */}
                <div className="p-6">
                  <ServiceCard
                    service={service}
                    onSelect={handleSelect}
                  />
                </div>

                {/* Selected indicator */}
                {selectedService?.id === service.id && (
                  <div
                    className="absolute bottom-0 left-0 right-0 h-0.5"
                    style={{ background: "linear-gradient(90deg, transparent, #c9a84c, transparent)" }}
                  />
                )}

                {/* Hover shimmer */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(201,168,76,0.04) 0%, transparent 50%)",
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* ── Booking Form ── */}
        {selectedService && (
          <div
            ref={formRef}
            className="mt-14 transition-all duration-700"
          >
            {/* Section label */}
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px flex-1 opacity-20" style={{ background: "#c9a84c" }} />
              <p
                className="tracking-[0.25em] text-xs uppercase"
                style={{ color: "#c9a84c", fontFamily: "'Montserrat', sans-serif" }}
              >
                Complete Your Booking
              </p>
              <div className="h-px flex-1 opacity-20" style={{ background: "#c9a84c" }} />
            </div>

            <div
              className="rounded-2xl p-8 md:p-10"
              style={{
                background:
                  "linear-gradient(160deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.015) 100%)",
                border: "1px solid rgba(201,168,76,0.2)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(201,168,76,0.1)",
              }}
            >
              <BookingForm service={selectedService} />
            </div>
          </div>
        )}
      </main>

      {/* ── Footer accent ── */}
      <footer className="relative z-10 text-center pb-10 opacity-30">
        <p
          className="text-xs tracking-widest uppercase"
          style={{ color: "#c9a84c", fontFamily: "'Montserrat', sans-serif" }}
        >
          Excellence in Every Detail
        </p>
      </footer>
    </div>
  );
}

export default Home;