"use client"


import { useQuery } from "@tanstack/react-query"
import { useEffect, useRef, useState } from "react"
import { useDebouncedCallback } from "use-debounce"
import css from "./Notes.module.css"
import type { NoteTag } from "@/types/note"
import SearchBox from "@/components/SearchBox/SearchBox"
import Pagination from "@/components/Pagination/Pagination"
import NoteList from "@/components/NoteList/NoteList"
import Link from "next/link"
import { getNotes, NoteApiResponse } from "@/lib/api/clientApi"


interface NotesProps {
  tag?: NoteTag
}

const Notes = ({ tag }: NotesProps) => {
  const [page, setPage] = useState(1)
  const [inputValue, setInputValue] = useState("")
  const [searchQuery, setSearchQuery] = useState(``)

  const prevDataRef = useRef<NoteApiResponse | null>(null)

  const debouncedSetSearchQuery = useDebouncedCallback((value: string) => {
    setSearchQuery(value)
    setPage(1)
  }, 300)

  const handleSearchChange = (value: string) => {
    setInputValue(value)
    debouncedSetSearchQuery(value)
  }

  const { data } = useQuery<NoteApiResponse, Error>({
    queryKey: [`notes`, page, searchQuery, tag],
    queryFn: () =>
      getNotes({
        page,
        perPage: 10,
        searchQuery,
        tag,
      }),
    placeholderData: () => prevDataRef.current ?? { notes: [], totalPages: 0 },
  })

  useEffect(() => {
    if (data) {
      prevDataRef.current = data
    }
  }, [data])

  const displayData: NoteApiResponse = data ?? { notes: [], totalPages: 0 }
  const hasNotes = displayData.notes.length > 0

  const onChangePage = (page: number) => {
    setPage(page)
  }

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox value={inputValue} onChange={handleSearchChange} />
        <Link className={css.button} href="/notes/action/create">
          Create note +
        </Link>
      </header>
      {hasNotes && <NoteList notes={displayData.notes} />}
      {displayData.totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={displayData.totalPages}
          onPageChange={onChangePage}
        />
      )}
    </div>
  )
}

export default Notes
