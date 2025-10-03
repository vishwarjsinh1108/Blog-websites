// Tools.jsx
export default function Tools(){
  return (
    <>
      <div className="hero">
        <span className="kicker">TOOLS</span>
        <h1>Recommended Tools</h1>
        <p>Hosting, themes, SEO, and writing utilities that actually help.</p>
      </div>

      <section className="section">
        <h2>Categories</h2>
        <div className="grid cols-3 text-light">
          {['Hosting','Themes','SEO','Email','Analytics','Writing'].map(name=>(
            <article className="card bg-dark text-light" key={name}>
              <h3>{name}</h3>
              <p className="text-light">Curated picks with short reasons and starter links.</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
