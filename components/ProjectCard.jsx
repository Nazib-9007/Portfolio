export default function ProjectCard({ name, text, tech, url, live }) {
  return (
    <article className="card project">
      <h3>{name}</h3>
      <p>{text}</p>
      <ul className="chips">
        {tech.map(t => <li key={t}>{t}</li>)}
      </ul>
      <div className="row">
        <a className="btn ghost"
          href={url} target="_blank" rel="noreferrer">GitHub</a>
        {live && <a className="btn" href={live} target="_blank" rel="noreferrer">Live demo</a>}</div>
    </article>
  );
}
