import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import SearchBar from "./components/SearchBar";

function App() {
  // Students State
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Ali",
      age: 20,
      course: "React JS",
    },
    {
      id: 2,
      name: "Sara",
      age: 21,
      course: "JavaScript",
    },
    {
      id: 3,
      name: "Ahmed",
      age: 22,
      course: "HTML & CSS",
    },
    {
      id: 4,
      name: "Ayesha",
      age: 19,
      course: "Node JS",
    },
  ]);

  // Search State
  const [search, setSearch] = useState("");

  // Dark Mode State
  const [darkMode, setDarkMode] = useState(false);

  // Edit Student State
  const [editingStudent, setEditingStudent] = useState(null);

  // Toggle Theme
  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  // Delete Single Student
  const deleteStudent = (id) => {
    const updatedStudents = students.filter(
      (student) => student.id !== id
    );
    setStudents(updatedStudents);
  };

  // Delete All Students
  const deleteAllStudents = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete all students?"
    );

    if (confirmDelete) {
      setStudents([]);
    }
  };

  // Edit Student
  const editStudent = (id) => {
    const student = students.find(
      (student) => student.id === id
    );
    setEditingStudent(student);
  };

  // Search Filter
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className={`min-h-screen ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      <Navbar
        darkMode={darkMode}
        toggleTheme={toggleTheme}
      />

      <div className="max-w-7xl mx-auto p-6">

        <StudentForm
          students={students}
          setStudents={setStudents}
          editingStudent={editingStudent}
          setEditingStudent={setEditingStudent}
        />

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <div className="bg-green-100 border border-green-300 rounded-lg p-4 mb-6">
          <h2 className="text-xl font-bold text-green-700">
            Total Students : {students.length}
          </h2>
        </div>

        <button
          onClick={deleteAllStudents}
          className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 mb-6"
        >
          🗑 Delete All Students
        </button>

        <StudentList
          students={filteredStudents}
          deleteStudent={deleteStudent}
          editStudent={editStudent}
        />
      </div>

      <Footer />
    </div>
  );
}

export default App;