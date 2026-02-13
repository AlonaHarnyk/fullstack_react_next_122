"use client";

import { fetchProductsByCategory } from "@/lib/products-api";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function ProductsClient() {
  const { slug } = useParams<{ slug: string[] }>();
  const category = slug[0];

  const { data: products } = useQuery({
    queryKey: ["products", { category }],
    queryFn: () => fetchProductsByCategory(category),
    refetchOnMount: false,
  });

  return (
    <ul>
      {products?.map(({ title, id }) => (
        <li key={id}><Link href={`/product-details/${id}`}>{title}</Link></li>
      ))}
    </ul>
  );
}
