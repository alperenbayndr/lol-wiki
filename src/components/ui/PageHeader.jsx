// sayfalarin ustundeki baslik kismi
export default function PageHeader({ title, subtitle, children }) {
  return (
    <div className="border-b border-gold-500/40 bg-dark-800">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="text-3xl font-bold text-gold-300">{title}</h1>
        {subtitle && <p className="mt-2 text-gold-100/70">{subtitle}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </div>
  )
}
