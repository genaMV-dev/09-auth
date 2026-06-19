import { LoginRequest, NewNoteBody, Note, NoteTag, SessionRes, UpdateMeReq } from "@/types/note"
import { nextServer } from "./api"
import { User } from "@/types/user"
const NEXT_PUBLIC_NOTEHUB_TOKEN = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN

const BASE_URL = "https://notehub-api.goit.study"

export interface NoteApiResponse {
  notes: Note[]
  totalPages: number
}

interface NoteResponseParams {
  page: number
  perPage: number
  searchQuery?: string
  tag?: NoteTag
}
export async function getNotes({
  page,
  perPage,
  searchQuery,
  tag,
}: NoteResponseParams): Promise<NoteApiResponse> {
  const res = await nextServer.get<NoteApiResponse>("/notes", {
    params: {
      page,
      perPage,
      search: searchQuery,
      tag,
    },
  })

  return res.data
}

export async function createNote(newNote: NewNoteBody): Promise<Note> {
  const res = await nextServer.post<Note>("/notes", newNote)

  return res.data
}

export async function deleteNote(noteId: string): Promise<Note> {
  const res = await nextServer.delete<Note>(`/notes/${noteId}`)

  return res.data
}


export async function getNoteItem(Id: string): Promise<Note> {
  const res = await nextServer.get<Note>(`/notes/${Id}`)

  return res.data
}

export async function login(loginData: LoginRequest) {
  const {data} = await nextServer.post<User>("/auth/login", loginData)

  return data
}

export async function register(registerData: LoginRequest) {
  const {data} = await nextServer.post<User>("/auth/register", registerData)

  return data
}


export async function checkSession() {
  const {data} = await nextServer.get<SessionRes>("/auth/session")

  return data
}

export async function getMe() {
  const {data} = await nextServer.get<User>("/users/me")

  return data
}


export async function updateMe(req: UpdateMeReq) {
  const {data} = await nextServer.patch<User>("/users/me", req)

  return data
}



export async function logout() {
  const {data} = await nextServer.post<SessionRes>("/auth/logout")

  return data
}
