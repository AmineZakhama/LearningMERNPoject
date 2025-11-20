import React from 'react';
import '../Css/CategoryCard.css'; // Import direct du fichier CSS

function CourseCard({ image, title, instructor = {}, progress, lesson }) {
  return (
    <div className="courseCardCC">
      <img src={image} alt={title} className="courseImageCC" />
      <h3 className="courseTitleCC">{title}</h3>
      
      {instructor.name && (
        <div className="instructorCC">
          <img 
            src={instructor.avatar} 
            alt={`${instructor.name}'s avatar`} 
            className="instructorAvatarCC" 
          />
          <span className="instructorNameCC">{instructor.name}</span>
        </div>
      )}

      <div className="progressBarCC">
        <div className="progressFillCC" style={{ width: `${progress}%` }}></div>
      </div>
      
      <span className="lessonCountCC">Lesson {lesson}</span>
    </div>
  );
}

export default CourseCard;
