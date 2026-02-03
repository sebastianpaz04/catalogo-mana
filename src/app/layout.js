import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Catálogo Maná',
  description: 'Emprendimiento familiar',
  icons: {
    icon: '/iconoMana.png', 
    shortcut: '/iconoMana.png', // Para navegadores viejos
    apple: '/iconoMana.png', 
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="flex flex-col min-h-screen bg-gray-100">
        
        <Navbar />

        <main className="flex-grow container mx-auto px-4 py-8">
          {children}
        </main>

        <Footer />
        
      </body>
    </html>
  );
}