
import ProductCard from "../components/productcard";
import { products } from "../lib/products";


export default function ProductsPage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Our Products</h1>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
