// Updates.jsx
export default function Updates(){
  return (
    <>
      <div className="hero">
        <span className="kicker">UPDATES</span>
        <h1>Release Notes & News</h1>
        <p>Product changes, site tweaks, and important announcements.</p>
      </div>

      <section className="section">
        <h2>Changelog</h2>
        <div className="grid">
          {[1,2,3].map(v=>(
            <article className="card bg-dark text-light" key={v}>
              <h3>v1.0.{v} — Title</h3>
              <p className="text-light">Fixes, improvements, and new components added.</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
