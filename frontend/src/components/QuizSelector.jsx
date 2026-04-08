import React, { useEffect, useState } from "react";
import axios from "axios";

function QuizSelector() {
  const [subjects, setSubjects] = useState([]);
  const [units, setUnits] = useState([]);

  // ✅ 1. Subjects load (page load hote hi)
  useEffect(() => {
    axios.get("http://localhost:5000/subjects")
      .then(res => setSubjects(res.data))
      .catch(err => console.log(err));
  }, []);

  // ✅ 2. Subject change → units load
  const handleSubjectChange = async (e) => {
    const subjectId = e.target.value;

    const res = await axios.get(`http://localhost:3000/subject/${subjectId}`);
    setUnits(res.data);
  };

  // ✅ 3. Unit change → quiz load
  const handleUnitChange = async (e) => {
    const unit = e.target.value;

    const res = await axios.get(
      `http://localhost:5000/quiz/Computer/${unit}`
    );

    console.log(res.data); // abhi console me check karo
  };

  return (
    <div className="container mt-4">
      <h3>Select Subject & Unit</h3>

      {/* Subject */}
      <select className="form-select mb-3" onChange={handleSubjectChange}>
        <option>Select Subject</option>
        {subjects.map(sub => (
          <option key={sub._id} value={sub._id}>
            {sub.name}
          </option>
        ))}
      </select>

      {/* Unit */}
      <select className="form-select" onChange={handleUnitChange}>
        <option>Select Unit</option>
        {units.map((unit, index) => (
          <option key={index} value={unit.name}>
            {unit.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default QuizSelector;