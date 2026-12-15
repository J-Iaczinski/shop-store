import { FaTwitter, FaFacebookF, FaInstagram, FaGithub } from 'react-icons/fa6';
import { Container } from './Container';
import { Newsletter } from './Newsletter';

export function Footer() {
  return (
    <footer>
      <div className="bg-[#f2f2f2] mt-48 md:mt-28 pb-10 font-inter text-gray-600 flow-root">
        <Container>
          <div className="-translate-y-1/2 -mb-16 md:-mb-8">
            <Newsletter />
          </div>
          <div className="flex flex-col gap-8 md:flex-row justify-between">
            <div className="mt-4 md:mt-8 flex justify-between flex-col md:items-start md:text-left gap-4 md:max-w-xs">
              <h1 className="font-archivo md:text-4xl text-5xl text-black tracking-tighter">
                SHOP.CO
              </h1>
              <p className="text-sm">
                We have clothes that suits your style and wich you're proud to
                wear. From woman to men.
              </p>
              <div className="flex gap-2 cursor-pointer">
                <FaTwitter size={18} />
                <FaFacebookF size={18} />
                <FaInstagram size={18} />
                <FaGithub size={18} />
              </div>
            </div>
            <div className="cursor-pointer grid grid-cols-2 md:grid-cols-4 gap-6 md:flex-1">
              <div className="flex flex-col gap-3">
                <h2 className="font-bold text-black tracking-widest text-sm mb-1">
                  COMPANY
                </h2>
                <p>About</p>
                <p>Features</p>
                <p>Works</p>
                <p>Career</p>
              </div>
              <div className="flex flex-col gap-3">
                <h2 className="font-bold text-black tracking-widest text-sm mb-1">
                  HELP
                </h2>
                <p>Custoimer Support</p>
                <p>Delivery Details</p>
                <p>Terms & Conditions</p>
                <p>Privacy Policy</p>
              </div>
              <div className="flex flex-col gap-3">
                <h2 className="font-bold text-black tracking-widest text-sm mb-1">
                  FAQ
                </h2>
                <p>Account</p>
                <p>Manage Deliveries</p>
                <p>Orders</p>
                <p>Payments</p>
              </div>
              <div className="flex flex-col gap-3">
                <h2 className="font-bold text-black tracking-widest text-sm mb-1">
                  RESOURCES
                </h2>
                <p>Free eBooks</p>
                <p>Development Tutorial</p>
                <p>How to - Blog</p>
                <p>Youtube Playlist</p>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
