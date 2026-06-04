export default function CTA() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded-[2.5rem] p-8 sm:p-12 lg:p-16 text-center overflow-hidden shadow-2xl">
          {/* Decorative */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3"></div>
          <div className="absolute top-10 right-10 text-6xl animate-float opacity-50">🚀</div>
          <div className="absolute bottom-10 left-10 text-6xl animate-float-slow opacity-50">⭐</div>

          <div className="relative">
            <div className="inline-block bg-yellow-300 text-purple-900 px-4 py-1.5 rounded-full text-sm font-black mb-6 animate-bounce-slow">
              🔥 KUOTA TERBATAS — JANGAN SAMPAI KEHABISAN!
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight" style={{ fontFamily: "Fredoka" }}>
              Saatnya Anak Anda<br />
              <span className="bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-300 bg-clip-text text-transparent">Berkarya & Berprestasi!</span>
            </h2>
            <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-8">
              Daftarkan sekarang dan beri anak Anda kesempatan menjadi <strong>Pencipta Karya Digital</strong> — bukan sekadar pengguna HP.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <a
                href="https://wa.me/6289696153434?text=Halo%20Kak%20Fani,%20saya%20tertarik%20mendaftarkan%20anak%20saya%20di%20Workshop%20Digital%20Creative%20Kids.%20Mohon%20info%20lebih%20lanjut."
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center gap-3 bg-white hover:bg-yellow-300 text-purple-700 hover:text-purple-900 px-8 py-5 rounded-full font-black text-lg shadow-2xl hover:scale-105 transition-all"
              >
                <svg className="w-6 h-6 group-hover:rotate-12 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                DAFTAR LEWAT WHATSAPP
              </a>
            </div>

            <div className="inline-flex items-center gap-3 bg-white/15 backdrop-blur-md rounded-full px-5 py-3 border border-white/20">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-white text-xl">
                👩
              </div>
              <div className="text-left">
                <div className="text-white/80 text-xs">Hubungi langsung</div>
                <div className="text-white font-bold">Kak Fani — 089696153434</div>
              </div>
            </div>

            <div className="mt-8 italic text-yellow-200 text-lg font-medium" style={{ fontFamily: "Fredoka" }}>
              "Dari Pengguna HP Menjadi Pencipta Karya Digital."
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
