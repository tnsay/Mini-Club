export interface Student {
  id: number
  name: string
  course: string
  year: string
  status: "Active" | "New" | "Busy"
  favoriteHobby?: string
  Goal?: string

}