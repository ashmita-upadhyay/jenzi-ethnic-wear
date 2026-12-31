import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Categories from '@/components/Categories';
import ProductCatalog from '@/components/ProductCatalog';
import Footer from '@/components/Footer';
import Filter from "@/components/Filter"


export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF6F0]">
      <Hero />
      <Categories />
      <ProductCatalog />
<Filter/>
      <Footer />
    </main>
  );
}