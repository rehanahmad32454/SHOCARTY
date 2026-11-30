import { FaCheck } from "react-icons/fa";
import { useSelector } from "react-redux";

export const RenderSteps = () => {
  const { step } = useSelector((state) => state.order);

  const steps = [
    { id: 1, title: "Delivery Address" },
    { id: 2, title: "Payment Method" },
    { id: 3, title: "Review Order" },
  ];
  return (
    <div className="w-full max-w-lg p-2">
      <div
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))`,
        }}
      >
        {steps.map((item) => (
          <div key={item.id} className="relative flex justify-center">
            {item.id !== steps.length && (
              <div className="absolute top-5 left-1/2 w-full border-t border-dashed border-gray-600" />
            )}
            <div
              className={`relative z-10 h-10 w-10 shrink-0 flex items-center justify-center border rounded-full ${item.id < step ? "bg-violet-500" : "bg-violet-300"}`}
            >
              {item.id < step ? <FaCheck /> : item.id}
            </div>
          </div>
        ))}
      </div>
      <div
        className="grid mt-2"
        style={{
          gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))`,
        }}
      >
        {steps.map((item) => (
          <div key={item.id} className="text-center">
            {item.title}
          </div>
        ))}
      </div>
    </div>
  );
};
