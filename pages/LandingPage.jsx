import { Link } from 'react-router-dom';
import Photo from '../components/Photo';
import { profile } from '../data/content';
export default function LandingPage() {

  return (
    <main className="hero wrap">
      <div>
        <p>Hi, I am {profile.name}</p>
        <h1>{profile.title}</h1>
        <p>I study Information and Communication Engineering at BUP, Dhaka, and build web projects while learning React, TypeScript and Python.</p>
        <Link className="btn" to="/portfolio">Explore Portfolio</Link>
      </div>
      <Photo />
    </main>
  );
}
