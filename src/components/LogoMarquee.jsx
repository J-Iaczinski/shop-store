// components/LogoMarquee.jsx
import logo1 from '../assets/logo1.png';
import logo2 from '../assets/logo2.png';
import logo3 from '../assets/logo3.png';
import logo4 from '../assets/logo4.png';
import logo5 from '../assets/logo5.png';

const logos = [
  { src: logo1, alt: 'Versace' },
  { src: logo2, alt: 'Zara' },
  { src: logo3, alt: 'Gucci' },
  { src: logo4, alt: 'Prada' },
  { src: logo5, alt: 'Calvin Klein' },
];

export function LogoMarquee() {
  // A lista é duplicada para que o loop seja contínuo
  const items = [...logos, ...logos];

  return (
    <section className="overflow-hidden bg-black py-8">
      <div className="flex w-max animate-marquee items-center">
        {items.map((logo, i) => (
          <div
            key={`${logo.alt}-${i}`}
            className="flex shrink-0 items-center px-12"
          >
            <img
              src={logo.src}
              alt={logo.alt}
              className="h-8 w-auto object-contain brightness-0 invert sm:h-10"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
