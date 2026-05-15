import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./routes/Home";
import { Blog } from "./routes/Blog";
import { Topics } from "./routes/Topics";
import { Category } from "./routes/Category";
import { Post } from "./routes/Post";
import { About } from "./routes/About";
import { NotFound } from "./routes/NotFound";
import { AdminLayout } from "./routes/admin/AdminLayout";
import { AdminIndex } from "./routes/admin/AdminIndex";
import { AdminNew } from "./routes/admin/AdminNew";
import { AdminEdit } from "./routes/admin/AdminEdit";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/topics" element={<Topics />} />
        <Route path="/category/:slug" element={<Category />} />
        <Route path="/post/:slug" element={<Post />} />
        <Route path="/about" element={<About />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminIndex />} />
          <Route path="new" element={<AdminNew />} />
          <Route path=":slug" element={<AdminEdit />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
