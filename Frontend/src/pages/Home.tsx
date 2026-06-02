import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";
import BookingForm from "../components/BookingForm";
import type { Service } from "../types";

function SkeletonCard() {
  return (
    <div
      className="rounded-2xl p-6 animate-pulse"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
        border: "1px solid rgba(201,168,76,0.1)",
      }}
    >
      <div className="w-10 h-10 rounded-lg mb-4" style={{ background: "rgba(201,168,76,0.08)" }} />
      <div className="h-5 rounded mb-3 w-3/4" style={{ background: "rgba(255,255,255,0.06)" }} />
      <div className="h-3 rounded mb-2 w-full" style={{ background: "rgba(255,255,255,0.04)" }} />
      <div className="h-3 rounded mb-4 w-2/3" style={{ background: "rgba(255,255,255,0.04)" }} />
      <div className="h-6 rounded mb-5 w-1/3" style={{ background: "rgba(201,168,76,0.08)" }} />
      <div className="h-9 rounded-lg w-full" style={{ background: "rgba(201,168,76,0.1)" }} />
    </div>
  );
}

function Home() {
  const [services, setServices] = useState<Service[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(true);
  const formRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/services")
      .then((res) => res.json())
      .then((data) => {
        setServices(data);
        setLoading(false);
        setTimeout(() => setLoaded(true), 100);
      })
      .catch((err) => {
        console.error("Error fetching services:", err);
        setLoading(false);
      });
  }, []);

  const handleSelect = (service: Service) => {
    setSelectedService(service);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    navigate("/login");
  };

  return (
    <div
      className="min-h-screen relative overflow-x-hidden"
      style={{
        background: "linear-gradient(160deg, #020d1f 0%, #041228 40%, #071a35 100%)",
        fontFamily: "'Cormorant Garamond', Georgia, serif",
      }}
    >
      {/* Ambient orbs */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <div className="absolute rounded-full opacity-10 blur-3xl"
          style={{ width: 600, height: 600, top: "-10%", left: "-10%",
            background: "radial-gradient(circle, #c9a84c 0%, transparent 70%)" }} />
        <div className="absolute rounded-full opacity-10 blur-3xl"
          style={{ width: 500, height: 500, bottom: "0%", right: "-5%",
            background: "radial-gradient(circle, #1a4a8a 0%, transparent 70%)" }} />
        <div className="absolute opacity-5"
          style={{ width: "200%", height: 1,
            background: "linear-gradient(90deg, transparent, #c9a84c, transparent)",
            top: "38%", left: "-50%", transform: "rotate(-8deg)" }} />
      </div>

      {/* Navbar */}
      <nav
        className="relative z-10 flex items-center justify-between px-8 py-5"
        style={{ borderBottom: "1px solid rgba(201,168,76,0.1)" }}
      >
        <div>
          <span
            className="text-2xl font-light"
            style={{ color: "#f0e6c8", letterSpacing: "0.04em" }}
          >
            Car<span className="italic" style={{ color: "#c9a84c" }}>Wash</span>
          </span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-5 py-2 rounded-lg text-xs tracking-widest uppercase transition-all duration-300"
          style={{
            border: "1px solid rgba(201,168,76,0.25)",
            color: "#c9a84c",
            fontFamily: "'Montserrat', sans-serif",
            background: "transparent",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.08)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Logout
        </button>
      </nav>

      {/* Header */}
      <header className="relative z-10 pt-12 pb-10 px-6 text-center">
        <p className="tracking-[0.35em] text-xs mb-4 uppercase"
          style={{ color: "#c9a84c", fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}>
          Premium Detailing & Care
        </p>
        <h1
          className={`text-5xl md:text-7xl font-light mb-4 transition-all duration-1000 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          style={{ color: "#f0e6c8", letterSpacing: "0.04em", lineHeight: 1.1 }}
        >
          The Art of the
          <span className="block italic"
            style={{ color: "#c9a84c", textShadow: "0 0 60px rgba(201,168,76,0.25)" }}>
            Clean Drive
          </span>
        </h1>
        <div className="flex items-center justify-center gap-3 mt-6 mb-2">
          <div className="h-px w-16 opacity-40" style={{ background: "#c9a84c" }} />
          <svg width="10" height="10" viewBox="0 0 14 14" fill="none">
            <rect x="7" y="0.5" width="9" height="9" transform="rotate(45 7 0.5)" fill="#c9a84c" opacity="0.8" />
          </svg>
          <div className="h-px w-16 opacity-40" style={{ background: "#c9a84c" }} />
        </div>
        <p className="text-sm mt-4 max-w-md mx-auto leading-relaxed opacity-70"
          style={{ color: "#c8d8f0", fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}>
          Choose a service. Book your slot. Leave with a vehicle that turns heads.
        </p>
      </header>

      {/* Services */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-3 gap-6">
          {loading
            ? [1, 2, 3].map((i) => <SkeletonCard key={i} />)
            : services.map((service, i) => (
              <div
                key={service.id}
                className={`transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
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
                  <div className="absolute top-0 right-0 w-16 h-16 opacity-30"
                    style={{ background: "linear-gradient(225deg, #c9a84c 0%, transparent 60%)" }} />
                  <div className="p-6">
                    <ServiceCard service={service} onSelect={handleSelect} />
                  </div>
                  {selectedService?.id === service.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5"
                      style={{ background: "linear-gradient(90deg, transparent, #c9a84c, transparent)" }} />
                  )}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500"
                    style={{ background: "linear-gradient(135deg, rgba(201,168,76,0.04) 0%, transparent 50%)" }} />
                </div>
              </div>
            ))}
        </div>

        {/* Booking Form */}
        {selectedService && (
          <div ref={formRef} className="mt-14 transition-all duration-700">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px flex-1 opacity-20" style={{ background: "#c9a84c" }} />
              <p className="tracking-[0.25em] text-xs uppercase"
                style={{ color: "#c9a84c", fontFamily: "'Montserrat', sans-serif" }}>
                Complete Your Booking
              </p>
              <div className="h-px flex-1 opacity-20" style={{ background: "#c9a84c" }} />
            </div>
            <div
              className="rounded-2xl p-8 md:p-10"
              style={{
                background: "linear-gradient(160deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.015) 100%)",
                border: "1px solid rgba(201,168,76,0.2)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(201,168,76,0.1)",
              }}
            >
              <BookingForm service={selectedService} />
            </div>
          </div>
        )}
      </main>

      <footer className="relative z-10 text-center pb-10 opacity-30">
        <p className="text-xs tracking-widest uppercase"
          style={{ color: "#c9a84c", fontFamily: "'Montserrat', sans-serif" }}>
          Excellence in Every Detail
        </p>
      </footer>
    </div>
  );
}

export default Home;