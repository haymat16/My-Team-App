
import React from 'react';
import MemberCard from './MemberCard'; 

function App() {
  // Our data list
  const teamData = [
    {
      id: 1,
      name: "Haymat",
      role: "React Student",
      photo: "./src/assets/saraFre.png",
      bio: "Haymanot learns react from GDG AASTU."
    },
    {
      id: 2,
      name: "Sara",
      role: "Lead Developer",
      photo: "./src/assets/Sara.png",
      bio: "Sara loves React and clean code."
    }
  ];

  const containerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    fontFamily: 'Arial, sans-serif'
  };

  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>Meet the Team</h1>
      <div style={containerStyle}>
        {teamData.map((member) => (
          <MemberCard 
            key={member.id}
            name={member.name}
            role={member.role}
            photo={member.photo}
            bio={member.bio}
          />
        ))}
      </div>
    </div>
  );
}

export default App;