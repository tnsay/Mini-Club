import {useState} from "react"
import type {Student} from "./types"

interface AddStudentFormProps {
  onAdd: (student: Student) => void
}

function AddStudentForm({onAdd}: AddStudentFormProps) {
  const [name, setName] = useState("")
  const [course, setCourse] = useState("")
  const [status, setStatus] = useState<"Active" | "New" | "Busy">("Active")

  function handleSubmit() {
    if (!name || !course) return

    const newStudent: Student = {
      id: Date.now(),
      name: name,
      course: course,
      year: "Year 1",
      status: status,
      favoriteHobby: "Not specified yet",
      Goal: "Not specified yet"
    }

    onAdd(newStudent)

    setName("")
    setCourse("")
    setStatus("Active")
  }

  return (
    <div style={{ marginTop: "32px", borderTop: "1px solid #ccc", paddingTop: "24px" }}>
      <h2>Add New Member</h2>

      <div style={{ marginBottom: "12px" }}>
        <label>Name</label><br />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Alice"
        />
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label>Course</label><br />
        <input
          type="text"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          placeholder="e.g. Frontend Development"
        />
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label>Status</label><br />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as "Active" | "New" | "Busy")}
        >
          <option value="Active">Active</option>
          <option value="New">New</option>
          <option value="Busy">Busy</option>
        </select>
      </div>

      <button
        onClick={handleSubmit}
        disabled={!name || !course}
      >
        Add Member
      </button>
    </div>
  )
}

export default AddStudentForm