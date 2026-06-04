import { IMAGES } from "../data/images";

export default function Outputs() {
  const outputs = [
    {
      icon: "🎬",
      title: "Video Presentation",
      desc: "Video perkenalan diri profesional siap publikasi",
      gradient: "from-purple-600 to-pink-600",
      image: IMAGES.g3,
      items: ["Perkenalan diri", "Hobi", "Cita-cita", "Prestasi"],
      meta: "Durasi 30–60 detik",
    },
    {
      icon: "🎨",
      title: "Karya Digital",
      desc: "Desain kreatif buatan tangan anak sendiri",
      gradient: "from-pink-500 to-orange-500",
      image: IMAGES.g4,
      items: ["Twibbon Peserta", "Design Canva"],
      meta: "Desain bertema cita-cita",
    },
    {
      icon: "🌐",
      title: "Website Prestasi",
      desc: "Portofolio digital pribadi yang bisa terus update",
      gradient: "from-blue-500 to-cyan-500",
      image: IMAGES.g8,
      items: ["Profil peserta", "Foto diri", "Video presentasi", "Karya digital", "Portofolio sederhana"],
      meta: "Bisa diakses & dibagikan",
    },
  ];

  return (
    <section id="outputs" className="py-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-block px-4 py-1.5 bg-orange-100 text-orange-700 rounded-full text-sm font-bold mb-4">
            🏆 HASIL AKHIR PESERTA
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4" style={{ fontFamily: "Fredoka" }}>
            Pulang Membawa <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">3 Karya Nyata!</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Bukan sekadar belajar — setiap peserta akan menghasilkan karya digital yang siap dipamerkan ke keluarga dan teman.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {outputs.map((o, i) => (
            <div
              key={i}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-100"
            >
              <div className="h-56 relative overflow-hidden">
                <img
                  src={o.image}
                  alt={o.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${o.gradient} opacity-60 group-hover:opacity-50 transition-opacity`}></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.2),transparent_70%)]"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-7xl group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500 filter drop-shadow-2xl">
                  {o.icon}
                </div>
                <div className="absolute top-4 right-4 bg-white/30 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold border border-white/40">
                  OUTPUT #{i + 1}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-black text-gray-900 mb-2" style={{ fontFamily: "Fredoka" }}>
                  {o.title}
                </h3>
                <p className="text-gray-600 mb-4">{o.desc}</p>

                <div className="space-y-1.5 mb-4">
                  {o.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${o.gradient}`}></div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className={`inline-flex items-center gap-1.5 text-xs font-bold bg-gradient-to-r ${o.gradient} bg-clip-text text-transparent`}>
                  <span>✨</span> {o.meta}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-gradient-to-r from-yellow-100 via-orange-100 to-pink-100 border-2 border-orange-200 rounded-2xl p-6 max-w-2xl">
            <div className="text-3xl mb-2">🎁</div>
            <p className="font-bold text-gray-900 text-lg">
              Plus E-Sertifikat Resmi + Dokumentasi Kegiatan!
            </p>
            <p className="text-gray-600 text-sm mt-1">
              Website prestasi dapat terus digunakan untuk mendokumentasikan perkembangan anak.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
