import { getNoteItem } from "@/lib/api/serverApi"
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query"
import NotePreview from "./NotePreview.client"


type Props = {
  params: Promise<{ id: string }>
}

const NotePreviewPage = async ({ params }: Props) => {
  const { id } = await params

  const queryClient = new QueryClient()

  await queryClient.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => getNoteItem(id),
  })

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotePreview />
    </HydrationBoundary>
  )
}

export default NotePreviewPage
