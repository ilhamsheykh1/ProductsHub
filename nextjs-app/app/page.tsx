import Link from "next/link";

export default function Home() {
  return (
    <main className="home-page">
      <section className="home-content">
        <h1>Welcome to ProductsHub</h1>

        <p>
          Discover a wide range of products and find exactly what
          you are looking for.
        </p>

        <Link href="/products" className="add-button">
          Explore Products
        </Link>
      </section>
    </main>
  );
}