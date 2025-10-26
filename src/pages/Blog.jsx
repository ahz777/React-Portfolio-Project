import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBlogPosts } from "../features/blogSlice";
import "./Blog.css";

const Blog = () => {
  const dispatch = useDispatch();
  const { posts, loading, error } = useSelector((state) => state.blog);

  useEffect(() => {
    if (!posts.length) {
      dispatch(fetchBlogPosts());
    }
  }, [dispatch, posts.length]);

  return (
    <section className="blog">
      <header className="blog-header">
        <h2>Latest Writings</h2>
        <p>Thoughts on web development, architecture decisions, and lessons learned along the way.</p>
      </header>

      {loading && <p className="blog-status">Loading articles...</p>}
      {error && <p className="blog-status blog-status--error">{error}</p>}

      <div className="blog-grid">
        {posts.map((post) => (
          <article
            key={post.id}
            className="blog-card">
            <div className="blog-card-body">
              <p className="blog-card-date">{new Date(post.publishedAt).toLocaleDateString()}</p>
              <h3>{post.title}</h3>
              <p className="blog-card-excerpt">{post.description}</p>
            </div>
            <a
              className="blog-card-link"
              href={post.url}
              target="_blank"
              rel="noreferrer">
              Read on Dev.to
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Blog;
