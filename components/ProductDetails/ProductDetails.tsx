import { Product } from "@/lib/products-api";
import Image from "next/image";

interface ProductProps {
  product: Product;
}

export default function ProductDetails({ product }: ProductProps) {
  console.log(product)
  
  return (
    <div>
      <h2>{product.title}</h2>
      <p>Price: {product.price}</p>
      <p>{product.description}</p>
      {/* <img src={product.images[0]} alt={product.title} width={240} /> */}
      <Image src={product.images[0]} alt={product.title} width={240} height={240}/>
    </div>
  );
}
