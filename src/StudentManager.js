import React, { useState } from 'react';
import './StudentManager.css';

function StudentManager() {

  // Initial students array
  const [students, setStudents] = useState([
    { id: 1, name: 'Alice',   course: 'Computer Science' },
    { id: 2, name: 'Bob',     course: 'Data Science'     },
    { id: 3, name: 'Charlie', course: 'Cybersecurity'    },
    { id: 4, name: 'Diana',   course: 'AI & ML'          },
    { id: 5, name: 'Eve',     course: 'Cloud Computing'  },
  ]);

  // State for new student input
  const [newStudent, setNewStudent] = useState({ id: '', name: '', course: '' });

  // Handle input changes
  const handleChange = (e) => {
    setNewStudent({ ...newStudent, [e.target.name]: e.target.value });
  };

  // Add student
  const addStudent = () => {
    if (!newStudent.id || !newStudent.name || !newStudent.course) {
      alert('Please fill all fields!');
      return;
    }
    setStudents([...students, newStudent]);
    setNewStudent({ id: '', name: '', course: '' }); // clear inputs
  };

  // Delete student
  const deleteStudent = (id) => {
    setStudents(students.filter(s => s.id !== id));
  };

  return (
    <div className="container">
      <h1>Student Manager</h1>

      {/* Input Section */}
      <div className="input-section">
        <input
          type="text"
          name="id"
          placeholder="Student ID"
          value={newStudent.id}
          onChange={handleChange}
        />
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={newStudent.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="course"
          placeholder="Course"
          value={newStudent.course}
          onChange={handleChange}
        />
        <button className="add-btn" onClick={addStudent}>Add Student</button>
      </div>

      {/* Student List */}
      {students.length === 0 ? (
        <p className="empty-msg">No students available</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, index) => (
              <tr key={index}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.course}</td>
                <td>
                  <button className="delete-btn" onClick={() => deleteStudent(s.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentManager;