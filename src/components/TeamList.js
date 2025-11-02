import { TeamMemberCard } from './TeamMemberCard';
import gabriel from './images/goku-ultra-instinct-5120x2880-22575.png';
import owen from '../images/Gemini_Generated_Image_nev9annev9annev9.png';
import michael from '../images/Gemini_Generated_Image_qqrvy7qqrvy7qqrv.png';

export function TeamList() {
  const team = [
    {
      id: 1,
      name: 'Edobor-Osula Gabriel Owen',
      role: 'Project Manager',
      photo: gabriel,
    },
    {
      id: 2,
      name: 'Owen Smith',
      role: 'Assistant Project Manager',
      photo: owen,
    },
    {
      id: 3,
      name: 'Michael Owen',
      role: 'Team Developer',
      photo: michael,
    },
  ];

  return (
    <div>
      <h3 style={{ marginTop: 0 }}>Team Members</h3>
      <div className="list">
        {team.map(m => (
          <TeamMemberCard
            key={m.id}
            name={m.name}
            role={m.role}
            photo={m.photo}
          />
        ))}
      </div>
    </div>
  );
}
