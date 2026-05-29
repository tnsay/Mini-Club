import { useState } from "react"
import type { Student } from "./types"
import StudentCard from "./StudentCard"
import AddStudentForm from "./AddStudentForm"

const initialStudents: Student[] = [
  { id: 1, name: "Alice", course: "Frontend Development", year: "Year 2", status: "Active", favoriteHobby: "Hiking and sketching UI ideas" , Goal: "Become a React expert and build amazing user interfaces!" },
  { id: 2, name: "Ben", course: "Web Design", year: "Year 1", status: "New", favoriteHobby: "Playing guitar" },
  { id: 3, name: "Sara", course: "JavaScript Basics", year: "Year 3", status: "Busy", favoriteHobby: "Speedcubing" },
]

function App() {
  const [students, setStudents] = useState<Student[]>(initialStudents)

  function handleAddStudent(newStudent: Student) {
    setStudents(prev => [...prev, newStudent])
  }
  
  return (
   <div style={{ maxWidth: "600px", margin: "0 auto", padding: "24px" }}>
      <h1>Student Club Dashboard</h1>
      <p>Total members: {students.length}</p>

      {students.length === 0 ? (
        <p>No students yet. Add the first student below.</p>
      ) : (
        students.map(student => (
          <StudentCard key={student.id} student={student} />
        ))
      )}

      

      <AddStudentForm onAdd={handleAddStudent} />


    </div>

  )
}

export default App