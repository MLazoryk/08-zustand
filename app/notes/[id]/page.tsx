export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import { fetchNoteById } from "@/lib/api/notes";
import { notFound } from "next/navigation";
import css from "./NoteDetails.module.css";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  try {
    const note = await fetchNoteById(id);
    return {
      title: note.title + " | NoteHub",
      description: note.content.slice(0, 160),
      openGraph: {
        title: note.title + " | NoteHub",
        description: note.content.slice(0, 160),
        url: "https://08-zustand-7kn5.vercel.app/notes/" + id,
        images: [
          { url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg" },
        ],
      },
    };
  } catch {
    return { title: "Note not found | NoteHub" };
  }
}
export default async function NoteDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let note;
  try {
    note = await fetchNoteById(id);
  } catch {
    notFound();
  }
  return (
    <main className={css.main}>
      <article className={css.article}>
        <h1>{note.title}</h1>
        <p>{note.content}</p>
        <span>{note.tag}</span>
      </article>
    </main>
  );
}
