import { Container } from './Container';
import { StarRating } from './StarRating';

export function NewArrivals({ products, loading, error }) {
  if (loading) {
    return <p className="py-16 text-center">Loading Products...</p>;
  }

  if (error) {
    return <p className="py-16 text-center text-red-600">Error: {error}</p>;
  }

  if (!products || products.length === 0) {
    return <p className="py-16 text-center">Products not found {error}</p>;
  }

  const newArrivals = products.slice(0, 4);
  return (
    <>
      <Container>
        <section className="border-b border-b-gray-200 mx-auto mt-5 w-full py-10">
          <h2 className="font-archivo text-5xl text-center mb-15 ">
            NEW ARRIVALS
          </h2>

          <ul className=" grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 ">
            {newArrivals.map((product) => (
              <li className="h-full flex flex-col gap-2 " key={product.id}>
                <div
                  className="bg-neutral-100 p-5 rounded-2xl h-64 transition-all duration-300 ease-out 
                          hover:-translate-y-1 hover:shadow-lg cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex-1 mt-4 flex flex-col gap-2 cursor-pointer transition-all duration-900 ease-out hover:underline">
                  <p className="line-clamp-1 font-inter font-medium ">
                    {product.title}
                  </p>
                  <StarRating rate={product.rating?.rate} />{' '}
                  <p className="font-inter font-bold text-2xl">
                    ${product.price?.toFixed(2)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <button
            className="mx-auto flex items-center 
          font-medium mt-10 border border-gray-200 
          py-2 px-14 rounded-full transition-all duration-250 ease-in-out  hover:underline hover:bg-gray-100/80 cursor-pointer "
          >
            View All
          </button>
        </section>
      </Container>
    </>
  );
}
