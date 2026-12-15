import { MdEmail } from 'react-icons/md';

export function Newsletter() {
  return (
    <div className=" bg-black p-10 rounded-2xl flex-col md:flex-row flex gap-8 md:items-center justify-between">
      <div>
        <h2 className="text-white font-archivo text-3xl max-w-xl">
          STAY UPTO DATE ABOUT OUR LATEST OFFERS
        </h2>
      </div>
      <div className="flex flex-col gap-2 w-full md:max-w-sm">
        <div className="bg-white p-2 rounded-full flex items-center gap-2 text-gray-500/80">
          <MdEmail size={20} />
          <input
            type="email"
            name="email"
            id="email-newsletter"
            placeholder="Enter your email adress"
            className="w-full min-w-0 text-sm font-semibold tracking-tight leading-tight bg-transparent outline-none placeholder:text-gray-500"
          />
        </div>
        <button className="bg-white cursor-pointer rounded-full w-full px-4 py-2 text-sm text-black font-semibold tracking-tight leading-tight">
          Subscribe to Newsletter
        </button>
      </div>
    </div>
  );
}
