import './SkillCard.css';

export default function SkillCard({ title, items }) {
    return (
        <div className="card">
            <h3>{title}</h3>
            <ul className="chips">
                {items.map(([name, img]) => (
                    <li key={name} className="skill">
                        {img && (
                            <span className="skill-icon">
                                <img src={img} alt="" loading="lazy"
                                    onError={(e) => { e.target.parentNode.hidden = true; }} />
                            </span>
                        )}
                        {name}
                    </li>
                ))}
            </ul>
        </div>
    );
}