export default function ArticleJumpLinks({
  label,
  links,
}: {
  label: string;
  links: readonly { id: string; text: string }[];
}) {
  return (
    <nav aria-label={label} className="my-8 border-y border-charcoal/15 py-3">
      <p className="mb-1 text-sm font-semibold text-charcoal">{label}</p>
      <ul className="flex flex-wrap gap-x-5 gap-y-1">
        {links.map(({ id, text }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="inline-flex min-h-10 items-center text-sm font-semibold text-cognac underline underline-offset-4 hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cognac"
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
