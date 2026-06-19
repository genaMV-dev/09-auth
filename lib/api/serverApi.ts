// lib/api/serverApi.ts

import { cookies } from 'next/headers';
import { nextServer } from './api';
import { Note, NoteTag } from '@/types/note';
import { User } from '@/types/user';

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

export const checkServerSession = async () => {
  // Дістаємо поточні cookie
  const cookieStore = await cookies();
  const res = await nextServer.get('/auth/session', {
    headers: {
      // передаємо кукі далі
      Cookie: cookieStore.toString(),
    },
  });
  // Повертаємо повний респонс, щоб proxy мав доступ до нових cookie
  return res;
};

export async function getNotes({
  page,
  perPage,
  searchQuery,
  tag,
}: NoteResponseParams): Promise<NoteApiResponse> {
  const cookieStore = await cookies()
  const res = await nextServer.get<NoteApiResponse>("/notes", {
    params: {
      page,
      perPage,
      search: searchQuery,
      tag,
    },
    headers: {
      Cookie: cookieStore.toString(),
    },
  })

  return res.data
}

export async function getNoteItem(Id: string): Promise<Note> {
  const cookieStore = await cookies()
  const res = await nextServer.get<Note>(`/notes/${Id}`, {
    headers: {
      Cookie: cookieStore.toString(),
    },
  })

  return res.data
}

export async function getMe() {
  const cookieStore = await cookies()
  const {data} = await nextServer.get<User>("/users/me", {
    headers: {
      Cookie: cookieStore.toString(),
    },
  })

  return data
}
