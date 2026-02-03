import { getProductoBySlug } from '@/lib/contentful';
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const producto = await getProductoBySlug(slug);

  if (!producto) {
    notFound();
  }

  const { nombre, precio, descripcion, imagen } = producto.fields;
  const imgUrl = imagen?.fields?.file?.url ? `https:${imagen.fields.file.url}` : null;

  const telefono = "5491157457233"; // acordate: con código de país, sin +
  const mensaje = `Hola! Me interesa el producto "${nombre}" que vi en la web.`;
  const whatsappUrl = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl">
      
      <Link href="/" className="text-gray-500 hover:text-blue-600 mb-6 inline-block transition">
        ← Volver al catálogo
      </Link>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 flex flex-col md:flex-row">
        
        <div className="md:w-1/2 bg-gray-100 relative h-64 md:h-auto">
          {imgUrl ? (
            <img 
              src={imgUrl} 
              alt={nombre} 
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">Sin Foto</div>
          )}
        </div>

        <div className="md:w-1/2 p-8 flex flex-col">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{nombre}</h1>
          <p className="text-2xl text-blue-600 font-bold mb-6">${precio}</p>
          
          <div className="prose text-gray-600 mb-8 flex-grow">
            {descripcion ? documentToReactComponents(descripcion) : 'Sin descripción detallada.'}
          </div>

          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white text-center font-bold py-3 px-6 rounded-lg transition transform hover:scale-105 shadow-md flex items-center justify-center gap-2"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67Z" />
            </svg>
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}