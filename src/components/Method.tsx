export default function Method() {
  const methods = [
    { icon: "👨‍🏫", title: "Demonstrasi", desc: "Mentor mencontohkan langsung di depan peserta" },
    { icon: "👯", title: "Praktik Berkelompok", desc: "Belajar seru bersama teman-teman" },
    { icon: "🎯", title: "Challenge Project", desc: "Tantangan menarik yang memicu kreativitas" },
    { icon: "🎤", title: "Presentasi Hasil", desc: "Setiap peserta tampil mempresentasikan karya" },
    { icon: "🎉", title: "Showcase Karya", desc: "Pameran hasil karya seluruh peserta" },
  ];

  const supplies = [
    { icon: "📱", text: "Smartphone Android/iPhone" },
    { icon: "📷", text: "Tripod HP" },
    { icon: "🎨", text: "Aplikasi Canva" },
    { icon: "🎬", text: "Aplikasi CapCut" },
    { icon: "🌐", text: "Koneksi Internet" },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(168,85,247,0.4),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(236,72,153,0.4),transparent_50%)]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur text-yellow-300 rounded-full text-sm font-bold mb-4 border border-white/20">
            🎓 METODE PEMBELAJARAN
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4" style={{ fontFamily: "Fredoka" }}>
            Belajar Sambil <span className="bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">Bermain!</span>
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Pendekatan interaktif yang sesuai karakteristik anak — menyenangkan, hands-on, dan penuh tantangan seru.
          </p>
        </div>

        {/* Method cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
          {methods.map((m, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 hover:bg-white/15 hover:scale-105 transition-all"
            >
              <div className="text-4xl mb-3">{m.icon}</div>
              <div className="text-white font-bold mb-1" style={{ fontFamily: "Fredoka" }}>{m.title}</div>
              <div className="text-white/70 text-xs">{m.desc}</div>
            </div>
          ))}
        </div>

        {/* Supplies */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-block px-3 py-1 bg-yellow-400 text-purple-900 rounded-full text-xs font-bold mb-3">
                📋 CHECKLIST PESERTA
              </div>
              <h3 className="text-3xl font-black text-white mb-3" style={{ fontFamily: "Fredoka" }}>
                Yang Perlu Dibawa
              </h3>
              <p className="text-white/80">
                Cukup bawa perlengkapan sederhana ini — semua aplikasi gratis dan mudah diinstall di HP anak.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {supplies.map((s, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-white/10 hover:bg-white/20 rounded-xl px-4 py-3 border border-white/10 transition-all"
                >
                  <div className="text-2xl">{s.icon}</div>
                  <div className="text-white font-medium">{s.text}</div>
                  <div className="ml-auto text-green-400">✓</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
