"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { fetchNotes } from "@/lib/api/notes";
import NoteList from "@/components/NoteList/NoteList";
import css from "./NotesClient.module.css";

export default function NotesClient({ tag }: { tag?: string }) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["notes", tag],
    queryFn: () =>
      fetchNotes({
        tag: tag && tag !== "All" ? tag : undefined,
        page: 1,
        perPage: 12,
      }),
  });

  return (
    <main className={css.main}>
      <div className={css.header}>
        <h1>Notes</h1>
        <Link href="/notes/action/create" className={css.createLink}>
          Create note +
        </Link>
      </div>
      {isLoading && <p>Loading...</p>}
      {isError && <p>Something went wrong.</p>}
      {data && <NoteList notes={data.notes} />}
    </main>
  );
}
