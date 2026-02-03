'use client'; 
import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';

export default function ProductList({ productosIniciales }) {
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState('alfabetico'); 
  const [productosFiltrados, setProductosFiltrados] = useState(productosIniciales);

  useEffect(() => {
    let resultado = productosIniciales.filter(p => 
      p.fields.nombre.toLowerCase().includes(busqueda.toLowerCase())
    );

    if (orden === 'alfabetico') {
      resultado.sort((a, b) => a.fields.nombre.localeCompare(b.fields.nombre));
    } else if (orden === 'precio-menor') {
      resultado.sort((a, b) => a.fields.precio - b.fields.precio);
    } else if (orden === 'precio-mayor') {
      resultado.sort((a, b) => b.fields.precio - a.fields.precio);
    }

    setProductosFiltrados(resultado);
  }, [busqueda, orden, productosIniciales]);

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-4 mb-8 justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-gray-100">
        
        <input 
          type="text" 
          placeholder="Buscar producto..." 
          className="w-full md:w-1/2 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <select 
          className="w-full md:w-auto p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-800"
          value={orden}
          onChange={(e) => setOrden(e.target.value)}
        >
          <option value="alfabetico"> Nombre (A-Z)</option>
          <option value="precio-menor"> Precio: Menor a Mayor</option>
          <option value="precio-mayor"> Precio: Mayor a Menor</option>
        </select>
      </div>

 
      {productosFiltrados.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
          {productosFiltrados.map((producto) => (
            <ProductCard key={producto.sys.id} producto={producto} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10 text-gray-500">
          <p className="text-xl">😕 No encontramos productos con ese nombre.</p>
        </div>
      )}
    </div>
  );
}