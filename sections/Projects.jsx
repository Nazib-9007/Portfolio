import { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import useGithubProjects from '../hooks/useGithubProjects';

export default function Projects() {
  const projects = useGithubProjects();
  const [type, setType] = useState('All');

  const order = ['React', 'Web', 'Python', 'Jupyter Notebook'];
  const rank = (t) => (order.includes(t) ? order.indexOf(t) : order.length);
  const types = [...new Set(projects.map((p) => p.type))]
    .sort((a, b) => rank(a) - rank(b));
  const shown = type === 'All' ? types : [type];

  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="row center">
        {['All', ...types].map((t) => (
          <button key={t} className={t === type ? 'btn' : 'btn ghost'}
            aria-pressed={t === type} onClick={() => setType(t)}>
            {t}
          </button>
        ))}
      </div>
      {shown.map((t) => (
        <div key={t}>
          <h3 style={{ margin: '28px 0 14px' }}>{t}</h3>
          <div className="grid">
            {projects.filter((p) => p.type === t).map((p) => (
              <ProjectCard key={p.url} {...p} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}