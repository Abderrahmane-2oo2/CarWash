import type { Service } from "../types";

interface Props {
  service: Service;
  onSelect: (service: Service) => void;
}

function ServiceCard({ service, onSelect }: Props) {
  return (
    <div className="flex flex-col h-full">
      {/* Icon placeholder */}
      <div
        className="w-10 h-10 rounded-lg mb-4 flex items-center justify-center"
        style={{
          background: "rgba(201,168,76,0.1)",
          border: "1px solid rgba(201,168,76,0.2)",
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3" />
          <rect x="9" y="11" width="14" height="10" rx="2" />
          <circle cx="12" cy="16" r="1" />
        </svg>
      </div>

      {/* Name */}
      <h2
        className="text-xl font-light mb-2"
        style={{ color: "#f0e6c8", letterSpacing: "0.02em", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
      >
        {service.name}
      </h2>

      {/* Description */}
      <p
        className="text-xs leading-relaxed mb-4 flex-1 opacity-60"
        style={{ color: "#c8d8f0", fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
      >
        {service.description}
      </p>

      {/* Price */}
      <div className="flex items-baseline gap-1 mb-5">
        <span
          className="text-2xl font-light"
          style={{ color: "#c9a84c", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          {service.price}
        </span>
        <span
          className="text-xs opacity-60"
          style={{ color: "#c9a84c", fontFamily: "'Montserrat', sans-serif" }}
        >
          MAD
        </span>
      </div>

      {/* Button */}
      <button
        onClick={() => onSelect(service)}
        className="w-full py-2.5 rounded-lg text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300"
        style={{
          background: "linear-gradient(135deg, #c9a84c 0%, #e2c97e 50%, #c9a84c 100%)",
          color: "#020d1f",
          fontFamily: "'Montserrat', sans-serif",
          boxShadow: "0 4px 20px rgba(201,168,76,0.2)",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 4px 28px rgba(201,168,76,0.4)")}
        onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 4px 20px rgba(201,168,76,0.2)")}
      >
        Book Now
      </button>
    </div>
  );
}

export default ServiceCard;