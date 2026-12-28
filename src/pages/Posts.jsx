import { useEffect, useState } from "react";
export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  async function loadPosts() {
    setLoading(true); setError("");
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts");
      if (!response.ok) throw new Error("Posts could not be loaded. Please try again.");
      setPosts((await response.json()).slice(0, 6));
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { loadPosts(); }, []);
  return <section className="section container posts-page">
    <p className="eyebrow">THE LUXEWEAR JOURNAL</p><h1>Notes & ideas<em>.</em></h1>
    <button className="button button-outline refresh-button" onClick={loadPosts}>Refresh stories ↻</button>
    {loading ? <p className="status">Loading stories...</p> : error ? <div className="status"><p>{error}</p><button className="button button-dark" onClick={loadPosts}>Try again</button></div> :
      <div className="posts-grid">{posts.map(p => <article className="post-card" key={p.id}><span>JOURNAL NOTE {String(p.id).padStart(2, "0")}</span><h2>{p.title}</h2><p>{p.body}</p></article>)}</div>}
  </section>;
}
