export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-10">
      <div className="container mx-auto px-4 text-center">
        
        <div className="mb-4">
          <p className="text-gray-400 text-sm mb-2">Síguenos en:</p>
          <a 
            href="https://www.instagram.com/mana_electrohogar/" 
            target="_blank" 
            className="text-pink-500 font-bold hover:text-pink-400 text-lg"
          >
            Instagram
          </a>
        </div>
        <div className="border-t border-gray-800 pt-4">
          <p className="text-sm text-gray-500">
            Desarrollado por <span className="text-white font-semibold">Sebastián Paz</span>
          </p>
        </div>

      </div>
    </footer>
  );
}