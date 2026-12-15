import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { Container } from './Container';

const testimonials = [
  {
    name: 'Sarah M.',
    text: "I'm blown away by the quality and style of the clothes I received from Shop.co.",
  },
  {
    name: 'Alex K.',
    text: 'Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co.',
  },
  {
    name: 'James L.',
    text: 'As someone who is always on the lookout for unique fashion pieces, Shop.co has become my go-to.',
  },
  {
    name: 'Connor M.',
    text: "I'm blown away by the quality and style of the clothes I received from Shop.co.",
  },
  {
    name: 'Jhonny K.',
    text: 'Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co.',
  },
  {
    name: 'Ferdinand L.',
    text: 'As someone who is always on the lookout for unique fashion pieces, Shop.co has become my go-to.',
  },
];

export function CustomerCarroussel() {
  const trackRef = useRef(null);
  const [visible, setVisible] = useState({});

  useEffect(() => {
    const track = trackRef.current;
    const cards = Array.from(track.children);

    const observer = new IntersectionObserver(
      (entries) => {
        setVisible((prev) => {
          const next = { ...prev };
          entries.forEach((entry) => {
            next[entry.target.dataset.index] = entry.intersectionRatio >= 0.98;
          });
          return next;
        });
      },
      { root: track, threshold: [0, 0.98, 1] },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const scrollBy = (direction) => {
    const card = trackRef.current.firstElementChild;
    const gap = 16;
    trackRef.current.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: 'smooth',
    });
  };

  return (
    <Container>
      <section className="my-20 mb-10">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-archivo text-3xl font-extrabold uppercase tracking-tight">
            Our Happy Customers
          </h2>

          <div className="flex gap-3">
            <button
              onClick={() => scrollBy(-1)}
              aria-label="Anterior"
              className="rounded-full p-2 hover:bg-gray-100"
            >
              <ArrowLeft />
            </button>
            <button
              onClick={() => scrollBy(1)}
              aria-label="Próximo"
              className="rounded-full p-2 hover:bg-gray-100"
            >
              <ArrowRight />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((t, i) => (
            <article
              key={t.name}
              data-index={i}
              className={`w-[85%] shrink-0 snap-start rounded-2xl border border-gray-200 p-6 transition duration-300 sm:w-[45%] lg:w-[calc(33.333%-11px)] ${
                visible[i] ? '' : 'opacity-60 blur-sm'
              }`}
            >
              <div className="mb-3 flex gap-1 text-yellow-400">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={18} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="font-medium">{t.name}</p>
              <p className="mt-2 text-sm text-gray-600">{t.text}</p>
            </article>
          ))}
        </div>
      </section>
    </Container>
  );
}
