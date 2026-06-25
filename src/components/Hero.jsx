import { hero } from "../data/content";

export default function Hero() {
  return (
    <section className="relative w-full h-[127.865vw] md:h-[39.7222vw] bg-[#006942] overflow-hidden flex items-center">
      {/* Background Image Layer */}
      <div className="absolute inset-0 w-full h-full">
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet={hero.imageDesktop}
          />
          <img
            src={hero.imageMobile}
            alt="Hero Banner"
            className="w-full h-full object-cover object-center select-none pointer-events-none"
          />
        </picture>
      </div>

      {/* Content Container (Fluid positioning using vw units) */}
      <div className="relative z-10 w-full h-full flex items-start md:items-stretch">
        <div className="absolute top-[6.51042vw] left-6 right-6 md:top-[7.76069vw] md:left-[5.64414vw] md:w-[40vw] flex flex-col items-start text-left text-white">
          {/* Circular sticker "NEW" */}
          <div className="w-[10.1562vw] h-[10.1562vw] md:w-[5.20833vw] md:h-[5.20833vw] rounded-full bg-[#E9FFAC] flex items-center justify-center font-display font-extrabold text-[2.21354vw] md:text-[1.14861vw] text-[#006942] tracking-wider mb-[2.60417vw] md:mb-[0.694444vw] shadow-sm select-none">
            NEW
          </div>
          {/* Headline */}
          <h1 className="font-display font-extrabold text-[9.11458vw] md:text-[4.16667vw] leading-[1.05] text-white mb-[2.278vw] md:mb-[1.666vw] tracking-tight">
            {hero.headline}
          </h1>
          {/* Subtext */}
          <p className="font-body font-medium text-[3.64583vw] md:text-[1.52778vw] leading-[1.443] text-white max-w-[80%] md:max-w-[30vw] mb-[3vw] md:mb-0">
            {hero.subtext}
          </p>
          {/* CTA Button */}
          <a
            href="#"
            className="w-[29.0365vw] h-[8.33333vw] md:w-[11.7778vw] md:h-[3.33333vw] flex items-center justify-center bg-white text-[#AF1685] font-display font-bold text-[2.99479vw] md:text-[1.11111vw] rounded-full mt-[3.25521vw] md:mt-[1.73611vw] transition-transform hover:scale-105 duration-200"
          >
            {hero.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
