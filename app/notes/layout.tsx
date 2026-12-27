import css from "./LayoutNotes.module.css";

export default function NotesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className={css.layout}>
      <aside className={css.sidebar}>
        <nav className={css.nav}>
          <a href="/notes/filter/All">All</a>
          <a href="/notes/filter/Todo">Todo</a>
          <a href="/notes/filter/Work">Work</a>
          <a href="/notes/filter/Personal">Personal</a>
          <a href="/notes/filter/Meeting">Meeting</a>
          <a href="/notes/filter/Shopping">Shopping</a>
        </nav>
      </aside>
      <div className={css.content}>{children}</div>
    </section>
  );
}
