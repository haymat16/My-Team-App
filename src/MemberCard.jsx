
import React from 'react';

function MemberCard(props) {
  const cardStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '20px',
    margin: '10px',
    width: '200px',
    textAlign: 'center',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    backgroundColor: '#fff'
  };

  const imageStyle = {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    objectFit: 'cover',
    marginBottom: '10px'
  };

  return (
    <div style={cardStyle}>
      <img src={props.photo} alt={props.name} style={imageStyle} />
      <h3>{props.name}</h3>
      <p style={{ color: 'gray', fontWeight: 'bold' }}>{props.role}</p>
      <p style={{ fontSize: '0.9rem' }}>{props.bio}</p>
    </div>
  );
}

export default MemberCard;