import { fetchNoteById } from '@/lib/api/notes';
import NoteDetails from '@/components/NoteDetails/NoteDetails';

export default async function NoteModal({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const note = await fetchNoteById(id);
  return <NoteDetails note={note} />;
}
