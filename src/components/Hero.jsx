import sexyCouple from '../assets/sexyCouple.png';
import { Container } from './Container';

const stats = [
  { value: '200+', label: 'International Brands' },
  { value: '2,000+', label: 'High-Quality Products' },
  { value: '30,000+', label: 'Happy Customers' },
];

function Sparkle({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`absolute fill-black ${className}`}
    >
      <path d="M12 0C12.6 7.4 16.6 11.4 24 12C16.6 12.6 12.6 16.6 12 24C11.4 16.6 7.4 12.6 0 12C7.4 11.4 11.4 7.4 12 0Z" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="overflow-hidden bg-[#f2f2f2]">
      <Container className="mx-auto grid max-w-[1280px] grid-cols-1 items-stretch px-20 sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:px-10">
        {/* Text */}
        <div className="relative z-10 min-w-0 py-12 text-center sm:py-14 md:py-16 lg:py-20 lg:text-left">
          <h1
            className="font-archivo font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-4xl
           sm:text-5xl md:text-6xl "
          >
            <span className="block whitespace-nowrap">Find clothes</span>
            <span className="block whitespace-nowrap">that matches</span>
            <span className="block whitespace-nowrap">your style</span>
          </h1>

          <p className="mx-auto mt-5 max-w-[30rem] font-inter text-sm font-light leading-relaxed text-gray-600 sm:text-base lg:mx-0">
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of
            style.
          </p>

          <button
            className="mt-7 rounded-full  bg-black px-10
           py-3 font-light text-white/90 cursor-pointer transition hover:bg-black/85 sm:mt-8 sm:px-12"
          >
            Shop Now
          </button>

          {/* Statistics */}
          <dl className="mt-8 flex flex-nowrap gap-2 items-start justify-center sm:mt-10 lg:justify-start">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`min-w-0 px-3 text-center lg:text-left xl:px-4 ${
                  i > 0 ? 'border-l border-gray-300' : 'pl-0'
                }`}
              >
                <dd
                  className="whitespace-nowrap font-archivo 
                font-extrabold leading-none text-[clamp(2rem,2.4vw,2.5rem)]"
                >
                  {stat.value}
                </dd>
                <dt
                  className="mt-2 whitespace-nowrap font-inter 
                font-light leading-tight text-gray-500 text-[clamp(0.625rem,0.9vw,0.875rem)]"
                >
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Image */}
        <div className="relative mx-auto flex min-h-[350px] w-full min-w-0 items-end justify-center sm:min-h-[400px] md:min-h-[450px] lg:mx-0 lg:min-h-0">
          <Sparkle className="right-[2%] top-[4%] h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 lg:h-16 lg:w-16" />

          <Sparkle className="left-[4%] top-[48%] h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8" />

          <img
            src={sexyCouple}
            alt="Couple wearing fashionable clothes"
            className="h-full w-full object-cover object-bottom"
          />
        </div>
      </Container>
    </section>
  );
}
