import Shell from "@/views/shell";

export { viewport } from "@/views/shell";

export default function Layout({ children }) {
  return <Shell lang="tl">{children}</Shell>;
}
