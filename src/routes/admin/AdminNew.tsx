import { PostForm } from "@/components/PostForm";

export function AdminNew() {
  const today = new Date().toISOString().slice(0, 10);
  return (
    <PostForm
      mode="new"
      initial={{
        slug: "",
        title: "",
        date: today,
        category: "finance",
        excerpt: "",
        body: "",
        draft: true,
      }}
    />
  );
}
