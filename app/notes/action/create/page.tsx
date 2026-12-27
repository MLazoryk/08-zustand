import type { Metadata } from "next";
import { connection } from "next/server";
import NoteForm from "@/components/NoteForm/NoteForm";
import css from "./CreateNote.module.css";
export const metadata: Metadata = {
  title: "Create a new note | NoteHub",
  description: "Create a new note with a title, content and tag.",
  openGraph: {
    title: "Create a new note | NoteHub",
    description: "Create a new note with a title, content and tag.",
    url: "https://08-zustand-7kn5.vercel.app/notes/action/create",
    images: [
      { url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg" },
    ],
  },
};
export default async function CreateNote() {
  await connection();
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
}
