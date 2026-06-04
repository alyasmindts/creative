import { IMAGES } from "../data/images";

export default function Hero() {
  return (
    <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-32 overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute top-20 -left-20 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
      <div className="absolute top-40 -right-20 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-20 left-1/3 w-96 h-96 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>

      {/* Floating emojis */}
      <div className="absolute top-32 left-[10%] text-5xl animate-float hidden md:block">🎤</div>
      <div className="absolute top-48 right-[8%] text-5xl animate-float-slow hidden md:block">🎨</div>
      <div className="absolute bottom-32 left-[15%] text-5xl animate-float hidden md:block">🎬</div>
      <div className="absolute bottom-20 right-[12%] text-5xl animate-float-slow hidden md:block">🌐</div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border-2 border-purple-200 px-4 py-2 rounded-full text-sm font-semibold text-purple-700 mb-6 shadow-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              🔥 Workshop Intensif untuk SD Kelas 4, 5 & 6
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight mb-6"
              style={{ fontFamily: "Fredoka" }}
            >
              <span className="block text-gray-900">Dari Pengguna HP</span>
              <span className="block bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent animate-gradient">
                Menjadi Pencipta
              </span>
              <span className="block text-gray-900">
                Karya Digital{" "}
                <span className="inline-block animate-wiggle">✨</span>
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Workshop praktik <strong className="text-purple-600">3,5 jam</strong> di mana anak Anda akan langsung membuat{" "}
              <strong>Video Presentasi</strong>, <strong>Desain Canva</strong>, dan{" "}
              <strong>Website Prestasi Pribadi</strong> — semua dalam satu hari!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <a
                href="https://wa.me/6289696153434?text=Halo%20Kak%20Fani,%20saya%20tertarik%20mendaftarkan%20anak%20saya%20di%20Workshop%20Digital%20Creative%20Kids"
                target="_blank"
                rel="noopener"
                className="group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 hover:from-purple-700 hover:via-pink-700 hover:to-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-purple-500/40 hover:shadow-purple-500/60 hover:scale-105 transition-all"
              >
                <span className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity"></span>
                <svg className="w-6 h-6 relative" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                <span className="relative">Daftarkan Anak Sekarang</span>
              </a>
              <a
                href="#materials"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-800 border-2 border-gray-200 px-8 py-4 rounded-full font-bold text-lg shadow-md hover:shadow-lg transition-all"
              >
                Lihat Materi 📚
              </a>
            </div>

            {/* Tagline pills */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {[
                { icon: "🎤", text: "Speak Confidently", color: "bg-purple-100 text-purple-700 border-purple-200" },
                { icon: "🎨", text: "Create Digitally", color: "bg-pink-100 text-pink-700 border-pink-200" },
                { icon: "🎬", text: "Edit Creatively", color: "bg-orange-100 text-orange-700 border-orange-200" },
                { icon: "🌐", text: "Showcase Achievement", color: "bg-blue-100 text-blue-700 border-blue-200" },
              ].map((t) => (
                <div
                  key={t.text}
                  className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold border-2 ${t.color}`}
                >
                  {t.icon} {t.text}
                </div>
              ))}
            </div>
          </div>

          {/* Right side: Photo collage */}
          <div className="relative">
            <div className="relative mx-auto max-w-md lg:max-w-lg">
              {/* Big gradient backdrop */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 via-pink-400 to-orange-400 rounded-[3rem] blur-3xl opacity-40 animate-pulse"></div>

              {/* Main big photo - hijab girl with laptop */}
              <div className="relative grid grid-cols-5 grid-rows-6 gap-3 h-[520px] sm:h-[580px]">
                <div className="col-span-3 row-span-4 relative rounded-3xl overflow-hidden shadow-2xl group">
                  <img
                    src={IMAGES.heroMain}
                    alt="Anak perempuan berhijab belajar dengan laptop"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="text-xs font-bold opacity-90 mb-1">🎨 DIGITAL CREATIVE</div>
                    <div className="font-bold text-sm" style={{ fontFamily: "Fredoka" }}>Belajar Canva & Desain</div>
                  </div>
                </div>

                <div className="col-span-2 row-span-3 relative rounded-3xl overflow-hidden shadow-2xl group">
                  <img
                    src={IMAGES.heroBoy}
                    alt="Anak laki-laki belajar dengan tablet"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pink-900/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="text-[10px] font-bold opacity-90">📱 SMART</div>
                    <div className="font-bold text-xs" style={{ fontFamily: "Fredoka" }}>Belajar Mudah</div>
                  </div>
                </div>

                <div className="col-span-2 row-span-3 relative rounded-3xl overflow-hidden shadow-2xl group">
                  <img
                    src={IMAGES.g3}
                    alt="Anak membuat video dengan smartphone"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-orange-900/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="text-[10px] font-bold opacity-90">🎬 KONTEN</div>
                    <div className="font-bold text-xs" style={{ fontFamily: "Fredoka" }}>Buat Video</div>
                  </div>
                </div>

                <div className="col-span-3 row-span-2 relative rounded-3xl overflow-hidden shadow-2xl group">
                  <img
                    src={IMAGES.g4}
                    alt="Anak SD presentasi hasil karya"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="text-[10px] font-bold opacity-90">🎤 SHOWCASE</div>
                    <div className="font-bold text-sm" style={{ fontFamily: "Fredoka" }}>Bangga dengan Karya!</div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -left-6 bg-white rounded-2xl shadow-xl p-3 animate-bounce-slow">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-white text-xl">✓</div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">E-Sertifikat</div>
                    <div className="text-[10px] text-gray-500">Resmi Diberikan</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-3 animate-bounce-slow animation-delay-2000">
                <div className="flex items-center gap-2">
                  <div className="text-2xl">⭐</div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">3,5 Jam</div>
                    <div className="text-[10px] text-gray-500">Intensif & Praktik</div>
                  </div>
                </div>
              </div>

              <div className="absolute top-1/3 -right-8 bg-gradient-to-br from-yellow-400 to-orange-500 text-white rounded-2xl shadow-xl px-4 py-2 rotate-12 animate-float">
                <div className="text-[10px] font-semibold">CUMA</div>
                <div className="text-xl font-black" style={{ fontFamily: "Fredoka" }}>250K</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
