import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchRandomQuote } from "../features/quoteSlice";
import "./Home.css";

const Home = () => {
  const dispatch = useDispatch();
  const { content, author, loading, error } = useSelector((state) => state.quote);

  useEffect(() => {
    dispatch(fetchRandomQuote());
  }, [dispatch]);

  return (
    <section className="home">
      <div className="home-intro">
        <p className="home-greeting">Hello, I'm</p>
        <h1 className="home-name">Abdallah Hassan Zidan</h1>
        <h2 className="home-role">Full Stack Developer</h2>
        <p className="home-bio">
          Building seamless digital experiences with a focus on performance, accessibility, and clean user interfaces.
        </p>
        <div className="home-links">
          <Link
            to="/projects"
            className="btn btn--primary">
            View Projects
          </Link>
          <Link
            to="/contact"
            className="btn btn--secondary">
            Let's Connect
          </Link>
        </div>
      </div>

      <div className="home-quote">
        <h3>Quote of the Moment</h3>
        <div className="quote-card">
          {loading && <p>Loading a great quote...</p>}
          {error && <p className="quote-card-error">{error}</p>}
          {!loading && !error && (
            <>
              <p className="quote-card-text">“{content}”</p>
              <p className="quote-card-author">— {author || "Unknown"}</p>
            </>
          )}
        </div>
        <button
          className="btn btn--ghost"
          type="button"
          onClick={() => dispatch(fetchRandomQuote())}
          disabled={loading}>
          {loading ? "Fetching..." : "Fetch New Quote"}
        </button>
      </div>
    </section>
  );
};

export default Home;
