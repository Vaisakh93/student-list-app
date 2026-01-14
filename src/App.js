import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [studentClass, setStudentClass] = useState("");

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editRoll, setEditRoll] = useState("");
  const [editClass, setEditClass] = useState("");

  const [search, setSearch] = useState("");

  // ================= ADD STUDENT =================
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !roll || !studentClass) {
      alert("All fields are required");
      return;
    }

    const rollExists = students.some((s) => s.roll === roll);
    if (rollExists) {
      alert("Roll number must be unique");
      return;
    }

    const newStudent = {
      id: students.length + 1,
      name,
      roll,
      class: studentClass,
    };

    setStudents([...students, newStudent]);

    // clear form
    setName("");
    setRoll("");
    setStudentClass("");
  };

  // ================= DELETE =================
  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  // ================= START EDIT =================
  const startEdit = (s) => {
    setEditId(s.id);
    setEditName(s.name);
    setEditRoll(s.roll);
    setEditClass(s.class);
  };

  // ================= SAVE EDIT =================
  const saveEdit = (id) => {
    if (!editName || !editRoll || !editClass) {
      alert("All fields are required");
      return;
    }

    const rollUsed = students.some(
      (s) => s.roll === editRoll && s.id !== id
    );
    if (rollUsed) {
      alert("Roll number must be unique");
      return;
    }

    setStudents(
      students.map((s) =>
        s.id === id
          ? { ...s, name: editName, roll: editRoll, class: editClass }
          : s
      )
    );
    setEditId(null);
  };

  // ================= CANCEL EDIT =================
  const cancelEdit = () => setEditId(null);

  // ================= SEARCH FILTER =================
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <h2 className="mb-3">🎓 Student List Management App</h2>

      {/* ================= ADD FORM ================= */}
      <form className="card p-3 mb-4" onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="Roll Number"
          value={roll}
          onChange={(e) => setRoll(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="Class (e.g., 10A, Grade 12)"
          value={studentClass}
          onChange={(e) => setStudentClass(e.target.value)}
        />

        <button className="btn btn-primary">Add Student</button>
      </form>

      {/* ================= SEARCH ================= */}
      <input
        className="form-control mb-3"
        placeholder="Search by student name..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* ================= TABLE ================= */}
      <table className="table table-bordered text-center">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Roll No</th>
            <th>Class</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.length === 0 ? (
            <tr>
              <td colSpan="5">No students found</td>
            </tr>
          ) : (
            filteredStudents.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>

                {/* NAME */}
                <td>
                  {editId === s.id ? (
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  ) : (
                    s.name
                  )}
                </td>

                {/* ROLL */}
                <td>
                  {editId === s.id ? (
                    <input
                      value={editRoll}
                      onChange={(e) => setEditRoll(e.target.value)}
                    />
                  ) : (
                    s.roll
                  )}
                </td>

                {/* CLASS */}
                <td>
                  {editId === s.id ? (
                    <input
                      value={editClass}
                      onChange={(e) => setEditClass(e.target.value)}
                    />
                  ) : (
                    s.class
                  )}
                </td>

                {/* ACTIONS */}
                <td>
                  {editId === s.id ? (
                    <>
                      <button
                        className="btn btn-success btn-sm me-2"
                        onClick={() => saveEdit(s.id)}
                      >
                        Save
                      </button>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={cancelEdit}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => startEdit(s)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteStudent(s.id)}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
