import { IMAGES } from "../data/images";

export default function Materials() {
  const materials = [
    {
      number: "01",
      title: "Public Speaking for Kids",
      icon: "🎤",
      gradient: "from-purple-500 via-purple-600 to-indigo-600",
      bg: "bg-purple-50",
      image: IMAGES.publicSpeaking,
      learn: [
        "Teknik berbicara percaya diri",
        "Cara memperkenalkan diri dengan menarik",
        "Teknik ekspresi dan intonasi",
        "Berani tampil di depan kamera",
        "Personal introduction presentation",
      ],
      practice: "Peserta membuat naskah singkat dan melakukan presentasi di depan kamera.",
    },
    {
      number: "02",
      title: "Digital Creative",
      icon: "🎨",
      gradient: "from-pink-500 via-rose-500 to-red-500",
      bg: "bg-pink-50",
      image: IMAGES.digitalCreative,
      learn: [
        "Mengenal konten digital positif",
        "Membuat desain kreatif menggunakan Canva",
        "Memilih warna, gambar, dan font menarik",
        "Membuat twibbon cita-cita",
      ],
      practice: 'Membuat desain digital bertema "Aku dan Cita-Citaku" atau "Prestasi dan Hobiku".',
    },
    {
      number: "03",
      title: "Content Editing",
      icon: "🎬",
      gradient: "from-orange-500 via-amber-500 to-yellow-500",
      bg: "bg-orange-50",
      image: IMAGES.contentEditing,
      learn: [
        "Dasar editing video menggunakan CapCut",
        "Menambahkan teks dan musik",
        "Transisi sederhana yang menarik",
        "Menyusun video yang siap publikasi",
      ],
      practice: "Mengedit video presentasi yang telah direkam menjadi video siap publikasi.",
    },
    {
      number: "04",
      title: "Web Prestasi",
      icon: "🌐",
      gradient: "from-blue-500 via-cyan-500 to-teal-500",
      bg: "bg-blue-50",
      image: IMAGES.webPrestasi,
      learn: [
        "Mengenal website pribadi & portofolio",
        "Fungsi portofolio digital",
        "Menampilkan profil dan karya",
        "Mengunggah video dan desain",
      ],
      practice: "Membuat Website Prestasi sederhana berisi foto, profil, cita-cita, video, dan karya digital.",
    },
  ];

  return (
    <section id="materials" className="py-20 bg-gradient-to-br from-white via-purple-50/50 to-pink-50/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-block px-4 py-1.5 bg-pink-100 text-pink-700 rounded-full text-sm font-bold mb-4">
            📚 MATERI WORKSHOP
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4" style={{ fontFamily: "Fredoka" }}>
            4 Materi <span className="bg-gradient-to-r from-pink-600 to-orange-500 bg-clip-text text-transparent">Powerfull</span> dalam 1 Hari
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Setiap materi dirancang interaktif dengan praktik langsung — anak Anda akan pulang membawa karya nyata!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {materials.map((m) => (
            <div
              key={m.number}
              className={`group relative ${m.bg} rounded-3xl p-6 lg:p-8 border-2 border-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden`}
            >
              <div className={`absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br ${m.gradient} rounded-full opacity-10 group-hover:opacity-20 transition-opacity blur-2xl`}></div>

              {/* Image */}
              <div className="relative h-44 -mx-6 lg:-mx-8 -mt-6 lg:-mt-8 mb-5 overflow-hidden">
                <img
                  src={m.image}
                  alt={m.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${m.gradient} opacity-40 group-hover:opacity-30 transition-opacity`}></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/80"></div>
                <div className={`absolute top-3 right-3 text-5xl font-black bg-white/95 backdrop-blur px-3 py-1 rounded-2xl shadow-lg bg-gradient-to-br ${m.gradient} bg-clip-text text-transparent`} style={{ fontFamily: "Fredoka" }}>
                  {m.number}
                </div>
              </div>

              <div className="flex items-start justify-between mb-4 relative">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${m.gradient} flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform`}>
                  {m.icon}
                </div>
              </div>

              <h3 className="text-2xl lg:text-3xl font-black text-gray-900 mb-4" style={{ fontFamily: "Fredoka" }}>
                {m.title}
              </h3>

              <div className="mb-5">
                <div className="text-xs font-bold text-gray-500 tracking-wider mb-2">YANG DIPELAJARI</div>
                <ul className="space-y-2">
                  {m.learn.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700 text-sm">
                      <svg className={`w-5 h-5 flex-shrink-0 mt-0.5 bg-gradient-to-br ${m.gradient} text-white rounded-full p-0.5`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/80 backdrop-blur rounded-xl p-4 border border-gray-100">
                <div className="text-xs font-bold text-gray-500 tracking-wider mb-1">💪 PRAKTIK LANGSUNG</div>
                <p className="text-sm text-gray-700">{m.practice}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
