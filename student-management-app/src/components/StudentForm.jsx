import { useEffect, useState } from "react";

const StudentForm = ({
  students,
  setStudents,
  editingStudent,
  setEditingStudent,
}) => {
  // Form States
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  // Auto Fill Form While Editing
  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name);
      setAge(editingStudent.age);
      setCourse(editingStudent.course);
    }
  }, [editingStudent]);

  // Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !age || !course) {
      alert("Please fill all fields");
      return;
    }

    // Update Student
    if (editingStudent) {
      const updatedStudents = students.map((student) =>
        student.id === editingStudent.id
          ? {
              ...student,
              name,
              age,
              course,
            }
          : student
      );

      setStudents(updatedStudents);
      setEditingStudent(null);

      alert("Student Updated Successfully");
    }

    // Add Student
    else {
      const newStudent = {
        id: Date.now(),
        name,
        age,
        course,
      };

      setStudents([...students, newStudent]);

      alert("Student Added Successfully");
    }

    // Clear Form
    setName("");
    setAge("");
    setCourse("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-lg rounded-xl p-6 mb-10"
    >
      <h2 className="text-2xl font-bold mb-5">
        {editingStudent ? "✏️ Update Student" : "➕ Add Student"}
      </h2>

      <div className="grid md:grid-cols-3 gap-4">
        <input
          type="text"
          placeholder="Student Name"
          className="border p-3 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Age"
          className="border p-3 rounded"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <input
          type="text"
          placeholder="Course"
          className="border p-3 rounded"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />
      </div>

      <button
        type="submit"
        className={`mt-5 px-6 py-3 rounded text-white ${
          editingStudent
            ? "bg-yellow-500 hover:bg-yellow-600"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {editingStudent ? "✏️ Update Student" : "➕ Add Student"}
      </button>
    </form>
  );
};

export default StudentForm;