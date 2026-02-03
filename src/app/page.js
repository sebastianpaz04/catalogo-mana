import { getProductos } from '../lib/contentful';
import ProductCard from '../components/ProductCard'; 
import ProductList from '../components/ProductList';
export default async function Home() {
  const productos = await getProductos();
  return (
    <div className="min-h-screen">
      

      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800">Nuestros Productos</h1>
        <p className="text-gray-500 mt-2"></p>
      </div>

      <ProductList productosIniciales={productos} />
      
    </div>
  );
}