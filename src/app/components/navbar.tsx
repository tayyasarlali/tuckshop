import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between p-4 text-white bg-green-600">
      <h1 className="font-bold text-xl">TuckShop</h1>
      <div className="space-x-4">
        <Link href="/">Home</Link>
        <Link href="/products">Products</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}
