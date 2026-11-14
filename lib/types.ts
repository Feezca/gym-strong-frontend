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
  id: number;
  name: string
  email: string
  phone: string
  membershipType: string
  joinDate: string
  status: "active" | "inactive"
  avatar?: string
  trainerId?: string
}

export interface Product {
  id: number
  name: string
  description: string
  price: number
  stock: number
  category: string
}

export interface Routine {
  id: number
  memberid: number
  memberName: string
  trainerid: number
  trainerName: string
  name: string
  description: string
  exercises: Exercise[]
  createdAt: string
}

export interface Exercise {
  id: number
  name: string
  sets: number
  reps: string
  rest: string
  notes?: string
}

export interface WorkoutLog {
  id: number
  routineid: number
  memberid: number
  date: string
  exercises: {
    exerciseid: number
    completed: boolean
    weight?: number
    notes?: string
  }[]
}

export interface Progress {
  id: number
  memberid: number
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

export interface Payment {
  id: number
  member: Member;
  amount: number;
  date: string;
  status: "paid" | "pending" | "overdue";
  method: string;
}
