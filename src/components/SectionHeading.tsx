export default function SectionHeading({ id, title, intro }: { id: string; title: string; intro?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 id={`${id}-title`} className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-3 text-muted">{intro}</p>}
    </div>
  )
}
