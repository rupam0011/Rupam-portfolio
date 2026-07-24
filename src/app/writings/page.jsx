import Writings from "./Writings";

export const generateMetadata = () => ({
  title: "Blog",
  description: "Technical writings and articles by Rupam Majumder.",
  keywords: "Blog, Technical Writing, Articles, Web Development",
});

export default function WritingsPage() {
  return <Writings />;
}
