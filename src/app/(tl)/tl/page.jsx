import HomeView, { homeMetadata } from "@/views/home";

export const metadata = homeMetadata("tl");

export default function Page() {
  return <HomeView lang="tl" />;
}
