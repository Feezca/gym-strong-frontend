import { Model } from "@/app/base/models/base-definitions"

// Shared types for the application
export type Role = 'SUPERADMIN' | 'ADMIN' | 'TRAINER' | 'MEMBER'
export interface User {
  id: number
  name: string
  email: string
  role: Role
  avatar?: string
}

export interface Member extends Model{
  name: string
  email: string
  phone: string
  membershipType: string
  joinDate: string
  status: "active" | "inactive"
  avatar?: string
  trainerId?: string
}

export interface Payment {
  id: string
  memberId: string
  memberName: string
  amount: number
  date: string
  status: "paid" | "pending" | "overdue"
  method: string
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  stock: number
  category: string
}

export interface Routine {
  id: string
  memberId: string
  memberName: string
  trainerId: string
  trainerName: string
  name: string
  description: string
  exercises: Exercise[]
  createdAt: string
}

export interface Exercise {
  id: string
  name: string
  sets: number
  reps: string
  rest: string
  notes?: string
}

export interface WorkoutLog {
  id: string
  routineId: string
  memberId: string
  date: string
  exercises: {
    exerciseId: string
    completed: boolean
    weight?: number
    notes?: string
  }[]
}

export interface Progress {
  id: string
  memberId: string
  date: string
  weight: number
  bodyFat?: number
  measurements?: {
    chest?: number
    waist?: number
    arms?: number
    legs?: number
  }
  photos?: string[]
}
