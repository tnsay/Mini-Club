import type {Student} from "./types"
import {useState} from "react"

interface StudentCardProps {
  student: Student
  onDelete: (id: number) => void
}

function getBorderColor(status: "Active" | "New" | "Busy") {
  if (status === "Active") return "2px solid green"
  if (status === "New") return "2px solid blue"
  return "2px solid orange"
}

function StudentCard({student, onDelete}: StudentCardProps) {
  const [showDetails, setShowDetails] = useState(false)

  return (
    //<div style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "16px", marginBottom: "12px" }}>
     <div style={{ border: getBorderColor(student.status), borderRadius: "8px", padding: "16px", marginBottom: "12px" }}> 
      <h3>{student.name}</h3>

      <p>{student.course} · {student.year}</p>
      <p>Status: {student.status}</p>

      <button onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? "Hide Details" : "Show Details"}
      </button>

      {showDetails && (
        <p style={{ marginTop: '10px', padding: '8px', backgroundColor: '#f9f9f9', borderRadius: '4px' }}>
           <strong>Favorite hobby </strong>: {student.favoriteHobby} <br />
   
           {student.Goal && (
             <>
               <br />
               <strong>Goal:</strong> {student.Goal}
             </>
           )}
        </p>
      )}

      <br />
      <br />

      <button
          onClick={() => onDelete(student.id)}
          style={{ background: "red", color: "white", border: "none", borderRadius: "4px", padding: "4px 10px", cursor: "pointer" }}
        >
          Delete
        </button>


    </div>
  )
}

export default StudentCard

