import { fetchProductsByCategory } from "@/lib/products-api";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import ProductsClient from "./ProductsClient";

interface ProductsPageProps {
  params: Promise<{ slug: string[] }>;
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
