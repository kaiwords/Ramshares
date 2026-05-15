import { Link } from "react-router-dom";
import { Category } from "@/lib/site.config";

export function CategoryPill({
  category,
  size = "sm",
}: {
  category: Category;
  size?: "sm" | "md";
}) {
  const isMd = size === "md";
  return (
    <Link
      to={`/category/${category.slug}`}
      className={`inline-flex items-center gap-2 uppercase tracking-[0.22em] hover:opacity-70 transition-opacity ${
        isMd ? "text-xs" : "text-[0.7rem]"
      }`}
      style={{ color: category.color }}
    >
      <span
        className={isMd ? "w-2 h-2 rounded-full" : "w-1.5 h-1.5 rounded-full"}
        style={{ backgroundColor: category.color }}
      />
      {category.name}
    </Link>
  );
}
