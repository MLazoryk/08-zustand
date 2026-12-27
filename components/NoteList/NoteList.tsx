import type { Note } from "@/types/note";
import NoteItem from "@/components/NoteItem/NoteItem";
import css from "./NoteList.module.css";
export default function NoteList({ notes }: { notes: Note[] }) {
  return (
    <ul className={css.list}>
      {notes.map((n) => (
        <li key={n.id}>
          <NoteItem note={n} />
        </li>
      ))}
    </ul>
  );
}
