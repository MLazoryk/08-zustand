import type { Note } from '@/types/note';

export default function NoteDetails({ note }: { note: Note }) {
  return (
    <div>
      <h2>{note.title}</h2>
      <p>{note.content}</p>
      <span>{note.tag}</span>
    </div>
  );
}
