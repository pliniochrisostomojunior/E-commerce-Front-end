import { Product } from "@/types";
import Link from "next/link";

interface ProductsDetailsPageProps {
    params: { id: string }
}

async function getProduct(id: string): Promise<Product> {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`)
    if (!response.ok) {
        throw new Error ('Produto não encontrado')
    }
    return response.json()
}

export default async function ProductDetailPage({ params }:ProductsDetailsPageProps) {
    return (
        <div className=" bg-gray-50">
            
            <Link className="align-text-bottom font-bold text-center" href="/">Voltar para a listagem</Link>
        </div>
    )
}