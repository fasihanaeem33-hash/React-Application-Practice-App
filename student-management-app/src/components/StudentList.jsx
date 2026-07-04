import StudentCard from "./StudentCard";

const StudentList = ({
  students,
  deleteStudent,
  editStudent,
}) => {
  return (
    <>
      <h2 className="text-3xl font-bold text-center mb-8">
        Student List
      </h2>

      {students.length === 0 ? (
        <div className="text-center mt-10">
          <h2 className="text-3xl font-bold text-red-500">
            😔 No Students Found
          </h2>

          <p className="mt-3 text-gray-500">
            Please add a new student.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              id={student.id}
              name={student.name}
              age={student.age}
              course={student.course}
              deleteStudent={deleteStudent}
              editStudent={editStudent}
            />
          ))}
        </div>
      )}
    </>
  );
};

export default StudentList;