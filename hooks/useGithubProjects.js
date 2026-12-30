import { useEffect, useState } from 'react';
import { projects as saved, profile } from '../data/content';

const USER = 'Nazib-9007';
const NOTEBOOK_REPO = 'Python';
const HIDDEN = ['Nazib-9007']; // add repo names you don't want to show
const CACHE = 'github-projects';
const TEN_MINUTES = 10 * 60 * 1000;

const getType = (r) => {
  if (/react/i.test(r.name) || r.topics?.includes('react')) return 'React';
  if (['HTML', 'CSS', 'JavaScript', 'TypeScript'].includes(r.language)) return 'Web';
  return r.language;
};

const getJson = async (path) => {
  const res = await fetch(`https://api.github.com/${path}`);
  if (!res.ok) throw new Error(`GitHub error ${res.status}`);
  return res.json();
};

async function load() {
  const [repos, files] = await Promise.all([
    getJson(`users/${USER}/repos?per_page=100&sort=pushed`),
    getJson(`repos/${USER}/${NOTEBOOK_REPO}/git/trees/HEAD?recursive=1`)
      .catch(() => null)
  ]);

  const list = repos
    .filter((r) => !r.fork && r.language && !HIDDEN.includes(r.name))
    .map((r) => {
      const own = saved.find((p) => p.repo === r.name);
      if (own) return { ...own, live: own.live || r.homepage };
      return {
        name: r.name.replace(/[-_]/g, ' '),
        type: getType(r),
        text: r.description || 'Source code on GitHub.',
        tech: [r.language],
        url: r.html_url,
        live: r.homepage
      };
    });

  const notebooks = files
    ? files.tree
        .filter((f) => f.path.endsWith('.ipynb'))
        .map((f) => ({
          name: f.path.split('/').pop().replace('.ipynb', '').replace(/_/g, ' '),
          type: 'Jupyter Notebook',
          text: `Notebook: ${f.path}`,
          tech: ['Jupyter Notebook'],
          url: `${profile.github}/${NOTEBOOK_REPO}/blob/HEAD/${encodeURI(f.path)}`
        }))
    : saved.filter((p) => p.type === 'Jupyter Notebook');

  return [...list, ...notebooks];
}

export default function useGithubProjects() {
  const [projects, setProjects] = useState(saved);

  useEffect(() => {
    try {
      const cache = JSON.parse(localStorage.getItem(CACHE));
      if (cache && Date.now() - cache.time < TEN_MINUTES) {
        setProjects(cache.data);
        return;
      }
    } catch { /* no usable cache */ }

    load()
      .then((data) => {
        setProjects(data);
        try {
          localStorage.setItem(CACHE, JSON.stringify({ time: Date.now(), data }));
        } catch { /* storage blocked */ }
      })
      .catch(() => { /* keep the saved list */ });
  }, []);

  return projects;
}