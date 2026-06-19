// lib/api/serverApi.ts

import { cookies } from 'next/headers';
import { nextServer } from './api';
import { Note, NoteTag } from '@/types/note';
import { User } from '@/types/user';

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
  const res = await nextServer.get<NoteApiResponse>(`${BASE_URL}/notes`, {
    params: {
      page,
      perPage,
      search: searchQuery,
      tag,
    },
    headers: {
      Authorization: `Bearer ${NEXT_PUBLIC_NOTEHUB_TOKEN}`,
    },
  })

  return res.data
}

export async function getNoteItem(Id: string): Promise<Note> {
  const res = await nextServer.get<Note>(`${BASE_URL}/notes/${Id}`, {
    headers: {
      Authorization: `Bearer ${NEXT_PUBLIC_NOTEHUB_TOKEN}`,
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
