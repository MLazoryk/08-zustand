import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found | NoteHub',
  description: 'The page you are looking for does not exist.',
  openGraph: {
    title: 'Page not found | NoteHub',
    description: 'The page you are looking for does not exist.',
    url: 'https://08-zustand-7kn5.vercel.app/not-found',
    images: [{ url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg' }],
  },
};

export default function NotFound() {
  return (
    <main style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>404 — Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link href='/'>Go home</Link>
    </main>
  );
}
