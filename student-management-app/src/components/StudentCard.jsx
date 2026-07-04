const StudentCard = ({
  id,
  name,
  age,
  course,
  deleteStudent,
  editStudent,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition duration-300 border border-gray-200">
      <div className="flex justify-center mb-4">
        <div className="w-20 h-20 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold">
          {name.charAt(0).toUpperCase()}
        </div>
      </div>

      <h2 className="text-2xl font-bold text-center text-blue-600 mb-4">
        {name}
      </h2>

      <p className="mb-2">
        <strong>Age:</strong> {age}
      </p>

      <p className="mb-5">
        <strong>Course:</strong> {course}
      </p>

      <div className="flex justify-between gap-3">
        <button
          onClick={() => editStudent(id)}
          className="flex-1 bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600 transition"
        >
          ✏️ Edit
        </button>

        <button
          onClick={() => deleteStudent(id)}
          className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
};

export default StudentCard;