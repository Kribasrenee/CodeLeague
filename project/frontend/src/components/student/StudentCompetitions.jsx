import React, { useState, useEffect } from 'react';

const StudentCompetitions = () => {
  const [competitions, setCompetitions] = useState([]);

  useEffect(() => {
    const fetchCompetitions = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/competitions');
        const data = await res.json();
        setCompetitions(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCompetitions();
  }, []);

  return (
    <div>
      <h1>Available Competitions</h1>
      <ul>
        {competitions.map(c => (
          <li key={c._id}>
            {c.title} ({c.dept}) | {new Date(c.startDate).toLocaleDateString()} - {new Date(c.endDate).toLocaleDateString()}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentCompetitions;
