import Link from 'next/link';

export default function Sidebar() {
  return (
    <nav>
      <Link href='/notes/filter/All'>All</Link>
      <Link href='/notes/filter/Todo'>Todo</Link>
      <Link href='/notes/filter/Work'>Work</Link>
      <Link href='/notes/filter/Personal'>Personal</Link>
      <Link href='/notes/filter/Meeting'>Meeting</Link>
      <Link href='/notes/filter/Shopping'>Shopping</Link>
    </nav>
  );
}
