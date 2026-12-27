import type { Metadata } from 'next';
import Link from 'next/link';
import css from './Home.module.css';

export const metadata: Metadata = {
  title: 'Home | NoteHub',
  description: 'Welcome to NoteHub — your simple notes app.',
  openGraph: {
    title: 'Home | NoteHub',
    description: 'Welcome to NoteHub — your simple notes app.',
    url: 'https://08-zustand-7kn5.vercel.app',
    images: [{ url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg' }],
  },
};

export default function Home() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Welcome to NoteHub</h1>
        <p className={css.description}>Create, organize and manage your notes effortlessly.</p>
        <Link href='/notes/filter/All' className={css.link}>Go to notes</Link>
      </div>
    </main>
  );
}
