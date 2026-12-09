import { Container } from './Container';
import casual from '../assets/casual.png';
import formal from '../assets/formal.png';
import gym from '../assets/gym.png';
import party from '../assets/party.png';

const categories = [
  {
    name: 'Casual',
    image: casual,
    className: 'md:col-span-2',
    imageClass: 'scale-150',
  },
  {
    name: 'Formal',
    image: formal,
    className: 'md:col-span-3',
    imageClass: 'scale-100',
  },
  {
    name: 'Party',
    image: party,
    className: 'md:col-span-3',
    imageClass: 'scale-100',
  },
  {
    name: 'Gym',
    image: gym,
    className: 'md:col-span-2',
    imageClass: 'scale-150',
  },
];

export function Category() {
  return (
    <Container>
      <section className="mb-10 rounded-3xl bg-neutral-100 p-5 sm:p-10">
        <h2 className="pb-10 text-center font-archivo text-2xl font-extrabold uppercase tracking-tight text-gray-800/90 sm:text-3xl">
          Browse by dress style
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
          {' '}
          {categories.map((cat) => (
            <div
              key={cat.name}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl bg-white 
                          h-44 sm:h-52 md:h-60 transition-all duration-300 ease-out 
                          hover:-translate-y-1 hover:shadow-lg
  ${cat.className}`}
            >
              <img
                src={cat.image}
                alt=""
                className={`absolute right-0 top-0 h-full w-1/2 object-cover object-top select-none
  transition-transform duration-500 ease-out
  ${cat.imageClass}`}
              />
              <p className="absolute left-5 top-5 z-10 font-inter text-lg font-medium transition-colors duration-300 group-hover:text-gray-500 sm:text-xl">
                {cat.name}
              </p>
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
}
