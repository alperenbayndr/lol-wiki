export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gold-500 bg-dark-900">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-gold-100/60">
        <p>SE 3355 Web Programlama Midterm Projesi - Muhammed Alperen Bayındır</p>
        <p className="mt-1">Veriler Riot Games Data Dragon API'sinden alınmaktadır.</p>
        {/* riot fan sitelerinden bu yaziyi istiyor */}
        <p className="mt-3 text-xs">
          LoLpedia, Riot Games tarafından onaylanmamıştır. League of Legends ve Riot Games, Riot Games, Inc.'in
          ticari markalarıdır.
        </p>
      </div>
    </footer>
  )
}
