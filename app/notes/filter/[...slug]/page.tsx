export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import NotesClient from "@/components/NotesClient/NotesClient";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const filter = slug.join(", ");
  return {
    title: "Notes filtered by: " + filter + " | NoteHub",
    description: "Browse notes filtered by " + filter + ".",
    openGraph: {
      title: "Notes filtered by: " + filter + " | NoteHub",
      description: "Browse notes filtered by " + filter + ".",
      url: "https://08-zustand-7kn5.vercel.app/notes/filter/" + slug.join("/"),
      images: [
        { url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg" },
      ],
    },
  };
}
export default async function FilterPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const tag = slug[0];
  return <NotesClient tag={tag} />;
}
