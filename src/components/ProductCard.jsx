const StarIcon = ({ filled, half }) => {
  if (half) {
    return (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="halfGrad">
            <stop offset="50%" stopColor="#AF1685" />
            <stop offset="50%" stopColor="#D1D5DB" />
          </linearGradient>
        </defs>
        <path
          d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"
          fill="url(#halfGrad)"
        />
      </svg>
    );
  }
  return (
    <svg
      className="w-3.5 h-3.5"
      viewBox="0 0 24 24"
      fill={filled ? "#AF1685" : "#D1D5DB"}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" />
    </svg>
  );
};

export default function ProductCard({ product }) {
  const rating = product.rating || 5;

  return (
    <div className="flex flex-col items-center text-center group transition-all duration-300 w-full">
      {/* Product Image Container (Constrained size to match the original spacing and avoid zoom-in) */}
      <div className="w-full aspect-square flex items-center justify-center overflow-hidden mb-4 p-4 md:p-6 bg-transparent">
        <img
          src={product.image}
          alt={product.name}
          className="max-w-[85%] max-h-[85%] object-contain group-hover:scale-105 transition-transform duration-300 select-none pointer-events-none"
        />
      </div>

      {/* Title */}
      <h3 className="font-display font-extrabold text-[13px] sm:text-[15px] text-charcoal mb-1 leading-snug group-hover:text-[#AF1685] transition-colors max-w-[200px]">
        {product.name}
      </h3>

      {/* Rating Stars */}
      <div className="flex justify-center items-center gap-0.5 my-1.5 select-none">
        {Array.from({ length: 5 }).map((_, i) => {
          const isFilled = i < Math.floor(rating);
          const isHalf = !isFilled && i < rating;
          return <StarIcon key={i} filled={isFilled} half={isHalf} />;
        })}
      </div>

      {/* Tagline */}
      <p className="font-body text-[12px] text-charcoal/60 mb-2 max-w-[190px] leading-[1.5]">
        {product.tagline}
      </p>

      {/* Price & CTA Link */}
      <div className="flex flex-col items-center gap-1 mt-auto">
        <span className="font-body font-bold text-[13px] sm:text-[15px] text-charcoal">{product.price}</span>
        <div className="text-[11px] sm:text-[12px] font-body font-bold uppercase tracking-widest text-[#AF1685] underline hover:text-[#AF1685]/80 transition-colors mt-2 select-none">
          LEARN MORE
        </div>
      </div>
    </div>
  );
}
