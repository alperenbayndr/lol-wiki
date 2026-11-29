export default function Section({ title, children }) {
  return (
    <section className="mt-10">
      <h2 className="mb-4 text-2xl font-bold text-gold-300">{title}</h2>
      {children}
    </section>
  )
}
