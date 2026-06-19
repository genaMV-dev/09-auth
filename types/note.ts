export type NoteTag = `Todo` | `Work` | `Personal` | `Meeting` | `Shopping` 

export interface Note {
  id: string
  title: string
  content: string
  tag: NoteTag
  createdAt: string
  updatedAt: string
}

export interface NewNoteBody {
  title: string
  content: string
  tag: NoteTag
}

export const NoteTags: NoteTag[] = [
  `Todo`,
  `Work`,
  `Personal`,
  `Meeting`,
  `Shopping`,
]

export interface LoginRequest{
  email: string,
  password: string
}

export interface SessionRes {
  message: string
}

export interface UpdateMeReq{
  username: string
}

