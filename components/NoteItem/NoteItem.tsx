import Link from "next/link";
import type { Note } from "@/types/note";
import css from "./NoteItem.module.css";
export default function NoteItem({ note }: { note: Note }) {
  return (
    <article className={css.item}>
      <Link href={"/notes/" + note.id} className={css.link}>
        <h3>{note.title}</h3>
        <p>{note.content.slice(0, 120)}</p>
        <span className={css.tag}>{note.tag}</span>
      </Link>
    </article>
  );
}
