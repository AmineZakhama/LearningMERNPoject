import React from 'react';
import CourseCard from './CourseCard';
import '../Css/CourseSection.css';

// Importation des images locales
import lesson1 from '../images/lesson1.png';
import lesson2 from '../images/lesson2.png';
import lesson3 from '../images/lesson3.png';

function CourseSection() {
  return (
    <section className="courseSectionCS">
      <div className="headerCS">
        <h2 className="titleCS">Welcome back, ready for your next lesson?</h2>
        <buttonCS className="viewHistoryCS">View history</buttonCS>
      </div>
      <div className="courseContainerCS">
        <div className="courseListCS">
          <CourseCard image={lesson1} title="HTML" instructor="Lina" progress={0} lesson="0 of 7" />
          <CourseCard image={lesson2} title="React" instructor="John" progress={85} lesson="6 of 8" />
          <CourseCard image={lesson3} title="Node" instructor="Sara" progress={50} lesson="3 of 6" />
        </div>
      </div>
    </section>
  );
}

export default CourseSection;
