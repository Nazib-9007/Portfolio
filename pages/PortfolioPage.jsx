import Navbar from '../components/Navbar';
import SkillCard from '../components/SkillCard';
import ContactForm from '../components/ContactForm';
import Photo from '../components/Photo';
import Projects from '../sections/Projects';
import useActiveSection from '../hooks/useActiveSection';
import { profile, skills } from '../data/content';

const ids = ['home', 'about', 'skills', 'projects', 'contact'];

export default function PortfolioPage() {
  const active = useActiveSection(ids);

  return (
    <>
      <Navbar ids={ids} active={active} />
      <main className="wrap">
        <section id="home" className="hero">
          <div>
            <p>Hi, I am {profile.name}</p>
            <h1>{profile.title}</h1>
            <div className="row">
              <a className="btn" href="#contact">Contact me</a>
              <a className="btn ghost" href={profile.github}>GitHub</a>
            </div>
          </div>
          <Photo />
        </section>

        <section id="about">
          <h2>About me</h2>
          <div className="about">
            <Photo />
            <div>
              <p>I am an undergraduate pursuing a BSc in Information and Communication Engineering at Bangladesh University of Professionals (BUP), Dhaka.</p>
              <p>I have a foundational understanding of C, C++, Java, JavaScript, TypeScript, Python and React.js. I am currently learning React.js, TypeScript and Python.</p>
              <p>My interests are full-stack web development, software engineering, AI and machine learning. I want to build practical solutions to real problems, and I am looking to collaborate on GitHub projects.</p>
            </div>
          </div>
        </section>

        <section id="skills">
          <h2>Technical skills</h2>
          <div className="grid">
            {Object.entries(skills).map(([title, items]) => (
              <SkillCard key={title} title={title} items={items} />
            ))}
          </div>
        </section>

        <Projects />

        <section id="contact">
          <h2>Contact me</h2>
          <p className="center-text">Have a project or want to collaborate? Send a message.</p>
          <ContactForm />
        </section>
      </main>

      <footer>
        <b className="logo">{profile.name}</b>
        <p>Learning, building and solving problems.</p>
        <div className="row center">
          <a href={profile.github}>GitHub</a>
          <a href={'mailto:' + profile.email}>{profile.email}</a>
          <a href="#home">Back to top</a>
        </div>
        <small>© {new Date().getFullYear()} {profile.name}</small>
      </footer>
    </>
  );
}