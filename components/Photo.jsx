import { useState } from 'react';
import { profile } from '../data/content';
export default function Photo() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="photo">
      {failed ? <span>N</span> :
        <img src={profile.photo} alt={`Profile picture of ${profile.name}`} onError={() => setFailed(true)} />}
    </div>
  );
}
