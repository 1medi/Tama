import ProductsView, { productsMetadata } from "@/views/products";

export const generateMetadata = ({ searchParams }) => productsMetadata("tl", searchParams);

export default function Page({ searchParams }) {
  return <ProductsView lang="tl" searchParams={searchParams} />;
}
