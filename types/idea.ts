export type Idea = {
  id: string
  title: string
  category: string
  description: string
  likes_count: number
  joins_count: number
  created_at?: string
  teknik?: string
  modal?: string
  tools?: string
  skill?: string
  kopdar_type?: string
  kopdar_date?: string
  kopdar_loc?: string
  kopdar_link?: string
}

export type Comment = {
  idea_id: string
  user_name: string
  roles: string[]
  content: string
  time?: string
}

export const ALL_ROLES = ["Donatur", "Marketing", "Medsos", "Konten Kreator"]

export const ROLE_COLOR: Record<string, string> = {
  "Donatur": "bg-orange-100 text-orange-700",
  "Marketing": "bg-blue-100 text-blue-700",
  "Medsos": "bg-pink-100 text-pink-700",
  "Konten Kreator": "bg-green-100 text-green-700",
}