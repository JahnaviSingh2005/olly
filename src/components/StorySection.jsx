import ProductCard from "./ProductCard";

export default function StorySection({ section }) {
  return (
    <section className="bg-white pt-12 pb-0 border-b border-black/[0.06]">
      {/* Section Title */}
      <div className="max-w-7xl mx-auto px-6 mb-8">
        <h2
          className="font-display text-2xl sm:text-[28px] tracking-tight text-left"
          style={{ color: "#AF1685", fontWeight: 300 }}
        >
          {section.title}
        </h2>
      </div>

      {/* Product Grid Container (Now positioned first) */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 md:gap-x-12 md:gap-y-16">
          {section.products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </div>

      {/* Full-Bleed Promo Banner (Now positioned second/at the bottom) */}
      <div className="relative w-full h-[129.903vw] md:h-[39.7222vw] overflow-hidden flex items-center">
        {/* Background Image Layer */}
        <div className="absolute inset-0 w-full h-full">
          <picture>
            {section.banner.imageMobile && (
              <source
                media="(max-width: 767px)"
                srcSet={section.banner.imageMobile}
              />
            )}
            <img
              src={section.banner.imageDesktop}
              alt=""
              className="w-full h-full object-cover object-center select-none pointer-events-none"
            />
          </picture>
        </div>

        {/* Banner Content Container */}
        <div className="relative z-10 w-full h-full flex items-start md:items-stretch">
          <div className="absolute top-[5.95277vw] left-6 right-6 md:top-[10.3006vw] md:left-[8.0429vw] md:w-[40vw] flex flex-col items-start text-left text-white">
            <h3 className="font-display font-extrabold text-[9.25987vw] md:text-[4.16667vw] leading-[1.05] mb-[2.31vw] md:mb-[1.666vw] tracking-tight">
              {section.banner.headline}
            </h3>
            <p className="font-body font-medium text-[3.70861vw] md:text-[1.52778vw] leading-[1.443] text-white max-w-[85%] md:max-w-[32vw] mb-[3vw] md:mb-0">
              {section.banner.subtext}
            </p>
            <a
              href="#"
              className="w-[29.4993vw] h-[8.46617vw] md:w-[11.7778vw] md:h-[3.33333vw] flex items-center justify-center bg-white text-[#AF1685] font-display font-bold text-[3.04253vw] md:text-[1.11111vw] rounded-full mt-[2.64568vw] md:mt-[1.73611vw] transition-transform hover:scale-105 duration-200"
            >
              {section.banner.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
