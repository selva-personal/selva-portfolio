/** A section heading with the lit bar from the reference design. */
export function SectionTitle({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      id={id}
      className="flex items-center gap-4 text-title font-bold tracking-tight"
    >
      <span
        aria-hidden="true"
        className="h-[1.1em] w-1.5 shrink-0 rounded-full bg-linear-to-b from-pink to-indigo"
      />
      {children}
    </h2>
  );
}
