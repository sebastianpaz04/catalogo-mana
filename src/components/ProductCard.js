import Link from 'next/link';

export default function ProductCard({ producto }) {
  const { nombre, precio, imagen, slug } = producto.fields;

  const imgUrl = imagen?.fields?.file?.url 
    ? `https:${imagen.fields.file.url}` 
    : null;

  return (
    <Link href={`/producto/${slug}`} className="group">
      <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 cursor-pointer h-full flex flex-col group">
        
        <div className="aspect-square bg-gray-100 relative overflow-hidden">
          {imgUrl ? (
            <img 
              src={imgUrl} 
              alt={nombre} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400 text-xs">Sin Foto</div>
          )}
        </div>

        <div className="p-3 md:p-4 flex flex-col flex-grow">
          <h3 className="text-sm md:text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2 mb-1">
            {nombre}
          </h3>
          
          <p className="text-base md:text-xl font-bold text-gray-900 mt-auto">
            ${precio}
          </p>
        </div>
      </div>
    </Link>
  );
}