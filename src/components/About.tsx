import { IMAGES } from "../data/images";

export default function About() {
  const goals = [
    { icon: "🎤", text: "Melatih keberanian berbicara di depan kamera" },
    { icon: "🎨", text: "Mengembangkan kreativitas digital peserta" },
    { icon: "🎬", text: "Mengenalkan keterampilan editing konten sejak dini" },
    { icon: "🌐", text: "Membimbing peserta membuat portofolio digital" },
    { icon: "📱", text: "Mengubah penggunaan HP dari konsumtif menjadi produktif" },
    { icon: "⭐", text: "Menumbuhkan percaya diri dan kebanggaan pada karya sendiri" },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1.5 bg-purple-100 text-purple-700 rounded-full text-sm font-bold mb-4">
            📖 TENTANG PROGRAM
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4" style={{ fontFamily: "Fredoka" }}>
            Apa Itu <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Digital Creative Kids?</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Workshop praktik intensif <strong>3,5 jam</strong> yang dirancang khusus untuk siswa SD kelas 4, 5, dan 6 agar mampu memanfaatkan teknologi dan smartphone secara <strong className="text-purple-600">positif, kreatif, dan produktif</strong>.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-center mb-16">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-purple-400 via-pink-400 to-orange-400 rounded-3xl blur-2xl opacity-30"></div>

            {/* Image card on top */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl mb-6 h-64 group">
              <img
                src={IMAGES.g6}
                alt="Anak-anak Indonesia belajar digital bersama"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 via-purple-900/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="inline-block bg-yellow-400 text-purple-900 text-xs font-black px-3 py-1 rounded-full mb-2">
                  🎯 LEARNING BY DOING
                </div>
                <h3 className="text-xl font-bold" style={{ fontFamily: "Fredoka" }}>
                  Praktik Langsung, Karya Nyata!
                </h3>
              </div>
            </div>

            <div className="relative bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded-3xl p-8 text-white shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-5xl">💡</div>
                <h3 className="text-2xl font-bold" style={{ fontFamily: "Fredoka" }}>
                  Komposisi Workshop
                </h3>
              </div>
              <p className="text-white/90 leading-relaxed mb-5 text-sm">
                Peserta akan <strong>langsung membuat karya digital nyata</strong> — mulai dari video presentasi, desain digital, hingga website prestasi pribadi.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/15 backdrop-blur rounded-xl p-4 border border-white/20">
                  <div className="text-3xl font-black" style={{ fontFamily: "Fredoka" }}>20%</div>
                  <div className="text-sm">Teori Singkat</div>
                </div>
                <div className="bg-white/15 backdrop-blur rounded-xl p-4 border border-white/20">
                  <div className="text-3xl font-black" style={{ fontFamily: "Fredoka" }}>80%</div>
                  <div className="text-sm">Praktik Nyata</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6" style={{ fontFamily: "Fredoka" }}>
              🎯 Tujuan Program
            </h3>
            <div className="space-y-3">
              {goals.map((g, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm hover:shadow-md border border-purple-100 hover:border-purple-300 transition-all hover:translate-x-1"
                >
                  <div className="text-2xl flex-shrink-0">{g.icon}</div>
                  <p className="text-gray-700 font-medium pt-1">{g.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
