const students = [
  { id: 1, name: "Alice", grade: "A" },
  { id: 2, name: "Bob", grade: "B" },
  { id: 3, name: "Charlie", grade: "A" },
  { id: 4, name: "David", grade: "C" },
];

function StudentGroups() {
  const groups = students.reduce((result, student) => {
    if (!result[student.grade]) result[student.grade] = [];
    result[student.grade].push(student);
    return result;
  }, {});

  return (
    <>
      {Object.entries(groups).map(([grade, members]) => (
        <div key={grade}>
          <h3>Grade {grade}</h3>
          <ul>
            {members.map((student) => (
              <li key={student.id}>{student.name}</li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

export default StudentGroups;
