import { Product } from "@/types";
import Image from "next/image";
import Link from "next/link";

async function getProducts():Promise<Product[]> {
  const response = await fetch('https://fakestoreapi.com/products')
  if (!response.ok) {
    throw new Error('Falha ao buscar produtos')
  }
  return response.json()
}

export default async function Home() {
  
  const products = await getProducts()

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8 md:px-12 lg:py-16  grid gap-y-6 text-center">
      <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl justify-center items-center">Nossos Produtos</h1>
      <div className="grid grid-cols-2 gap-4 justify-center mx-auto max-w-7xl">
        {products.map((product) => (
          <div className="group relative flex w-full max-w-xs flex-col gap-4 justify-center items-center overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1" key={product.id}>
            <img className="w-56 object-contain transition-transform duration-500 group-hover:scale-110 " src={product.image} alt={product.title} />
            <h3 className="text-md tracking-tight text-slate-900 font-semibold">{product.title}</h3>
            <p className="mt-4 text-lg text-gray-600">
              {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </p>
            <Link href={`/products/${product.id}`}>
              Ver Detalhes
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
