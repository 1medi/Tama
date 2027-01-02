import ProductsView, { productsMetadata } from "@/views/products";

export const generateMetadata = ({ searchParams }) => productsMetadata("en", searchParams);

export default function Page({ searchParams }) {
  return <ProductsView lang="en" searchParams={searchParams} />;
}
