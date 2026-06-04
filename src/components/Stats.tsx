export default function Stats() {
  const stats = [
    { number: "3,5", suffix: "JAM", label: "Workshop Intensif", icon: "⏱️", color: "from-purple-500 to-pink-500" },
    { number: "75-100", suffix: "ANAK", label: "Per Batch", icon: "👨‍👩‍👧‍👦", color: "from-pink-500 to-orange-500" },
    { number: "3", suffix: "KARYA", label: "Hasil Nyata", icon: "🏆", color: "from-orange-500 to-yellow-500" },
    { number: "80%", suffix: "PRAKTIK", label: "Learning by Doing", icon: "🎯", color: "from-blue-500 to-purple-500" },
  ];

  return (
    <section className="py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl border border-purple-100 p-6 lg:p-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="text-center group">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${s.color} text-3xl mb-3 shadow-lg group-hover:scale-110 transition-transform`}>
                  {s.icon}
                </div>
                <div className="font-black text-3xl lg:text-4xl bg-gradient-to-br from-gray-900 to-gray-600 bg-clip-text text-transparent" style={{ fontFamily: "Fredoka" }}>
                  {s.number}
                </div>
                <div className="text-xs font-bold text-purple-600 tracking-wider">{s.suffix}</div>
                <div className="text-sm text-gray-600 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
