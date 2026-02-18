import { fetchProductsByCategory } from "@/lib/products-api";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import ProductsClient from "./ProductsClient";
import { Metadata } from "next";

interface ProductsPageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({ params }: ProductsPageProps): Promise<Metadata>  {
  const { slug } = await params;
  const category = slug[0];

  return {
    title: `Products List by category: ${category}`,
    description: `List of products, which belong to ${category} category`,
  };
}

export default async function ProductsPage({ params }: ProductsPageProps) {
  const { slug } = await params;
  const category = slug[0];

  // await new Promise(r => setTimeout(r, 4000))

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["products", { category }],
    queryFn: () => fetchProductsByCategory(category),
  });

  return (
    <div>
      <main>
        <HydrationBoundary state={dehydrate(queryClient)}>
          <ProductsClient />
        </HydrationBoundary>
      </main>
    </div>
  );
}
