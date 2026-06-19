import { LoginRequest, NewNoteBody, Note, NoteTag, SessionRes, UpdateMeReq } from "@/types/note"
import { nextServer } from "./api"
import { User } from "@/types/user"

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

export async function login(loginData: LoginRequest): Promise<User> {
  const {data} = await nextServer.post<User>("/auth/login", loginData)

  return data
}

export async function register(registerData: LoginRequest): Promise<User> {
  const {data} = await nextServer.post<User>("/auth/register", registerData)

  return data
}


export async function checkSession(): Promise<SessionRes> {
  const {data} = await nextServer.get<SessionRes>("/auth/session")

  return data
}

export async function getMe(): Promise<User> {
  const {data} = await nextServer.get<User>("/users/me")

  return data
}


export async function updateMe(req: UpdateMeReq): Promise<User> {
  const {data} = await nextServer.patch<User>("/users/me", req)

  return data
}



export async function logout(): Promise<void> {
  await nextServer.post<SessionRes>("/auth/logout")
}
