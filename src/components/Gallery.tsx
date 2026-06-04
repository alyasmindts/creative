import { IMAGES } from "../data/images";

export default function Gallery() {
  const photos = [
    { src: IMAGES.groupLearning, label: "Belajar Berkelompok", tag: "Praktik Tim", color: "from-purple-600 to-pink-600" },
    { src: IMAGES.recordingVideo, label: "Rekam Video Sendiri", tag: "Content Creation", color: "from-pink-600 to-orange-500" },
    { src: IMAGES.heroMain, label: "Fokus & Kreatif", tag: "Digital Skills", color: "from-blue-600 to-purple-600" },
    { src: IMAGES.proudKarya, label: "Bangga dengan Karya", tag: "Showcase", color: "from-orange-500 to-red-500" },
    { src: IMAGES.heroBoy, label: "Antusias Belajar", tag: "Learning by Doing", color: "from-green-600 to-emerald-600" },
    { src: IMAGES.digitalCreative, label: "Praktik Desain Canva", tag: "Mentoring", color: "from-indigo-600 to-purple-600" },
    { src: IMAGES.contentEditing, label: "Editing Video CapCut", tag: "Tech Explorer", color: "from-pink-500 to-rose-500" },
    { src: IMAGES.showcase, label: "Tampil Percaya Diri", tag: "Public Speaking", color: "from-amber-500 to-orange-600" },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1.5 bg-pink-100 text-pink-700 rounded-full text-sm font-bold mb-4">
            📸 GALERI SUASANA WORKSHOP
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4" style={{ fontFamily: "Fredoka" }}>
            Suasana <span className="bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">Seru & Edukatif</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Anak-anak Indonesia belajar teknologi dengan ceria, fokus, dan penuh semangat — siap menjadi generasi pencipta karya digital!
          </p>
        </div>

        {/* Masonry-like grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((p, i) => (
            <div
              key={i}
              className={`group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                i === 0 || i === 5 ? "row-span-2 aspect-[3/5]" : "aspect-square"
              }`}
            >
              <img
                src={p.src}
                alt={p.label}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${p.color} opacity-0 group-hover:opacity-80 transition-opacity duration-300`}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

              <div className="absolute bottom-0 left-0 right-0 p-4 text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <div className="text-[10px] font-bold opacity-90 mb-1 tracking-wider">{p.tag.toUpperCase()}</div>
                <div className="font-bold text-sm sm:text-base" style={{ fontFamily: "Fredoka" }}>{p.label}</div>
              </div>

              <div className="absolute top-3 right-3 w-8 h-8 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-600 italic">
            "Setiap anak punya potensi luar biasa — kami bantu wujudkan menjadi karya nyata!" 🌟
          </p>
        </div>
      </div>
    </section>
  );
}
