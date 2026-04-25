import type { Service } from "../types";

interface Props {
  service: Service;
  onSelect: (service: Service) => void;
}

function ServiceCard({ service, onSelect }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 m-4 hover:shadow-xl transition">
      <h2 className="text-xl font-bold text-gray-800">
        {service.name}
      </h2>

      <p className="text-gray-500 mt-2">
        {service.description}
      </p>

      <p className="text-blue-600 font-semibold mt-3">
        {service.price} MAD
      </p>

      <button
        className="mt-4 w-full bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600 transition"
        onClick={() => onSelect(service)}
      >
        Book Now
      </button>
    </div>
  );
}

export default ServiceCard;