import React from 'react';
import Picture from '../Pictures/Picture.jpg'; 
import '../CSS/Picture.css';

function PictureComponent() {
  return (
    <div className="picture-wrapper">
      <img src={Picture} alt="Picture" className="profile-pic" />
    </div>
  );
}

export default PictureComponent;
