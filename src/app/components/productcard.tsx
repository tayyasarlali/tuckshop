type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <img src={product.image} alt={product.name} className="object-cover h-32 w-full rounded" />
      <h2 className="mt-2 text-lg font-semibold">{product.name}</h2>
      <p className="text-green-600 font-bold">Rs {product.price}</p>
    </div>
  );
}
