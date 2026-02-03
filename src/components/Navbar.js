import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-center">
        <Link href="/" className="text-3xl font-bold text-blue-900 tracking-wide uppercase">
          <img 
            src="/logoMana.png" 
            alt="Logo Mana" 
            className="h-15 w-40 object-fill group-hover:scale-110 transition-transform duration-300"
          />
        </Link>
      </div>
    </nav>
  );
}