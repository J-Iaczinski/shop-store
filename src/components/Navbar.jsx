// components/Navbar.jsx
import { useState } from 'react';
import {
  ChevronDown,
  CircleUser,
  Menu,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { Container } from './Container';

const links = [
  { label: 'Shop', children: ['T-Shirts', 'Jeans', 'Jackets', 'Hoodies'] },
  { label: 'On Sale', children: ['Up to 50% off', 'Last chance'] },
  { label: 'New Arrivals', children: ['This week', 'This month'] },
  { label: 'Brands', children: ['Nike', 'Adidas', 'Zara'] },
];

function SearchBar({ className = '' }) {
  return (
    <div
      className={`flex min-w-0 items-center gap-2 rounded-full bg-gray-100 px-3 py-2.5 lg:px-4 lg:py-3 ${className}`}
    >
      <Search size={20} className="shrink-0 text-gray-500" />
      <input
        type="text"
        placeholder="Search for products..."
        className="w-full min-w-0 bg-transparent outline-none placeholder:text-gray-500"
      />
    </div>
  );
}

function AccordionItem({ label, children, open, onToggle }) {
  if (!children) {
    return (
      <li className="border-b border-gray-200 py-4 font-medium">{label}</li>
    );
  }

  return (
    <li className="border-b border-gray-200">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-4 font-medium"
      >
        {label}
        <ChevronDown
          size={20}
          className={`transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          open ? 'grid-rows-[1fr] pb-4' : 'grid-rows-[0fr]'
        }`}
      >
        <ul className="overflow-hidden">
          {children.map((child) => (
            <li key={child} className="py-2 pl-4 text-gray-600">
              {child}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) =>
    setOpenIndex((current) => (current === index ? null : index));

  return (
    <nav className="bg-white font-inter">
      <Container className="flex items-center gap-3 py-6 lg:gap-6">
        {/* Logo */}
        <p className="shrink-0 cursor-pointer font-archivo text-2xl font-extrabold tracking-tighter sm:text-3xl lg:text-4xl">
          SHOP.CO
        </p>

        {/* Links: só desktop */}
        <ul className="hidden shrink-0 items-center gap-4 font-medium lg:flex">
          {links.map((link) => (
            <li key={link.label} className="cursor-pointer whitespace-nowrap">
              {link.label}
            </li>
          ))}
        </ul>

        {/* Busca: sempre visível, ocupa o espaço restante */}
        <SearchBar className="flex-1" />

        {/* Ícones: só desktop */}
        <div className="hidden shrink-0 items-center gap-4 lg:flex">
          <ShoppingBag size={24} className="cursor-pointer" />
          <CircleUser size={24} className="cursor-pointer" />
        </div>

        {/* Botão do menu: só mobile e tablet */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          className="shrink-0 cursor-pointer lg:hidden"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </Container>

      {/* Painel mobile: accordion e ícones */}
      {menuOpen && (
        <div className="border-t border-gray-200 lg:hidden">
          <Container className="pb-6 pt-4">
            <ul>
              {links.map((link, i) => (
                <AccordionItem
                  key={link.label}
                  label={link.label}
                  children={link.children}
                  open={openIndex === i}
                  onToggle={() => toggleItem(i)}
                />
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-6">
              <button
                type="button"
                className="flex items-center gap-2 font-medium"
              >
                <ShoppingBag size={24} />
                Carrinho
              </button>
              <button
                type="button"
                className="flex items-center gap-2 font-medium"
              >
                <CircleUser size={24} />
                Conta
              </button>
            </div>
          </Container>
        </div>
      )}
    </nav>
  );
}
