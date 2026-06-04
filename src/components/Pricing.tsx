export default function Pricing() {
  const facilities = [
    "Workshop Intensif 3,5 Jam",
    "Pendampingan Praktik Langsung",
    "E-Sertifikat Keikutsertaan",
    "Video Presentation Hasil Karya",
    "Desain Digital Hasil Karya",
    "Website Prestasi Pribadi",
    "Dokumentasi Kegiatan",
    "Konsultasi & Pendampingan Mentor",
  ];

  return (
    <section id="pricing" className="py-20 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-purple-300 via-pink-300 to-orange-300 rounded-full opacity-20 blur-3xl"></div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1.5 bg-yellow-100 text-yellow-800 rounded-full text-sm font-bold mb-4">
            💰 INVESTASI PROGRAM
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4" style={{ fontFamily: "Fredoka" }}>
            Investasi <span className="bg-gradient-to-r from-yellow-500 via-orange-500 to-pink-500 bg-clip-text text-transparent">Terbaik</span> untuk Anak
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Sebanding dengan keterampilan dan karya nyata yang diperoleh dalam satu kali workshop intensif.
          </p>
        </div>

        <div className="relative">
          {/* Animated border gradient */}
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 rounded-3xl blur-md opacity-75 animate-gradient"></div>

          <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid lg:grid-cols-5">
              {/* Left: Price */}
              <div className="lg:col-span-2 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 p-8 lg:p-10 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-60 h-60 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>

                <div className="relative">
                  <div className="inline-block bg-yellow-400 text-purple-900 px-3 py-1 rounded-full text-xs font-black mb-4">
                    ⚡ LIMITED SEATS
                  </div>
                  <div className="text-sm font-semibold opacity-90 mb-2">Biaya Investasi Peserta</div>
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className="text-3xl font-bold">Rp</span>
                    <span className="text-6xl lg:text-7xl font-black" style={{ fontFamily: "Fredoka" }}>250</span>
                    <span className="text-3xl font-bold">K</span>
                  </div>
                  <div className="text-white/90 mb-6">/ siswa untuk 3,5 jam workshop</div>

                  <div className="bg-white/15 backdrop-blur rounded-xl p-4 border border-white/20 mb-6">
                    <div className="text-xs font-bold opacity-90 mb-1">💡 SEBANDING DENGAN</div>
                    <div className="text-sm font-medium">
                      3 karya digital nyata + sertifikat + website pribadi + skill seumur hidup!
                    </div>
                  </div>

                  <a
                    href="https://wa.me/6289696153434?text=Halo%20Kak%20Fani,%20saya%20tertarik%20mendaftarkan%20anak%20saya%20di%20Workshop%20Digital%20Creative%20Kids.%20Mohon%20info%20lebih%20lanjut."
                    target="_blank"
                    rel="noopener"
                    className="group flex items-center justify-center gap-2 w-full bg-white text-purple-600 hover:bg-yellow-300 hover:text-purple-900 px-6 py-4 rounded-xl font-black text-lg shadow-lg transition-all hover:scale-105"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    DAFTAR SEKARANG
                  </a>
                  <div className="text-center text-white/80 text-xs mt-3">
                    Kak Fani • 089696153434
                  </div>
                </div>
              </div>

              {/* Right: Facilities */}
              <div className="lg:col-span-3 p-8 lg:p-10">
                <h3 className="text-2xl font-black text-gray-900 mb-2" style={{ fontFamily: "Fredoka" }}>
                  🎁 Fasilitas yang Diperoleh
                </h3>
                <p className="text-gray-600 text-sm mb-6">Semua sudah termasuk dalam biaya investasi.</p>

                <div className="grid sm:grid-cols-2 gap-3">
                  {facilities.map((f, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-3 hover:from-purple-100 hover:to-pink-100 transition-colors"
                    >
                      <div className="w-8 h-8 flex-shrink-0 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-md">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm font-semibold text-gray-800">{f}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-orange-200 rounded-xl">
                  <div className="flex items-start gap-3">
                    <div className="text-2xl">🎯</div>
                    <div>
                      <div className="font-bold text-gray-900 text-sm">Target Peserta: SD Kelas 4, 5, dan 6</div>
                      <div className="text-gray-600 text-xs mt-0.5">75 – 100 peserta per batch • Dengan pendampingan fasilitator dan mentor praktik</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
