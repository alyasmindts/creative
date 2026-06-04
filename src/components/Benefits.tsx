import { useState } from "react";

export default function Benefits() {
  const [tab, setTab] = useState<"kids" | "parents">("parents");

  const kidsBenefits = [
    "Lebih percaya diri berbicara",
    "Berani tampil di depan kamera",
    "Melatih komunikasi efektif",
    "Membuat konten digital sendiri",
    "Membuat portofolio digital",
    "Produktif menggunakan HP",
    "Kreatif menghasilkan karya",
    "Percaya diri menunjukkan potensi diri",
    "Membangun personal branding positif sejak dini",
  ];

  const parentsBenefits = [
    { icon: "📱", text: "Anak belajar memanfaatkan HP untuk kegiatan produktif" },
    { icon: "⏰", text: "Mengurangi ketergantungan gadget sebagai hiburan semata" },
    { icon: "🧠", text: "Membentuk kebiasaan menggunakan teknologi secara bijak" },
    { icon: "🎯", text: "Membantu menemukan bakat dan minat di bidang digital kreatif" },
    { icon: "💬", text: "Meningkatkan rasa percaya diri anak dalam berkomunikasi" },
    { icon: "🌟", text: "Memberikan ruang anak menunjukkan kemampuan terbaiknya" },
    { icon: "🚀", text: "Keterampilan digital bermanfaat untuk masa depan" },
    { icon: "📚", text: "Pengalaman belajar di luar pembelajaran akademik" },
    { icon: "⚡", text: "Kemampuan relevan dengan perkembangan zaman" },
    { icon: "👀", text: "Orang tua dapat melihat hasil karya nyata anak" },
    { icon: "🗂️", text: "Website prestasi sebagai dokumentasi perkembangan" },
    { icon: "💾", text: "Memudahkan penyimpanan karya dan prestasi secara digital" },
    { icon: "😊", text: "Anak merasa bangga terhadap hasil karyanya sendiri" },
    { icon: "🔥", text: "Meningkatkan motivasi untuk terus belajar dan berkarya" },
    { icon: "🏆", text: "Menumbuhkan semangat berprestasi melalui karya positif" },
  ];

  return (
    <section id="benefits" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1.5 bg-green-100 text-green-700 rounded-full text-sm font-bold mb-4">
            💎 MANFAAT WORKSHOP
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4" style={{ fontFamily: "Fredoka" }}>
            Investasi <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Masa Depan</span> Anak
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Manfaat luar biasa untuk anak Anda dan ketenangan pikiran untuk Anda sebagai orang tua.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-white p-1.5 rounded-full shadow-lg border border-gray-200">
            <button
              onClick={() => setTab("parents")}
              className={`px-6 py-3 rounded-full font-bold text-sm transition-all ${
                tab === "parents"
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              👨‍👩‍👧 Untuk Orang Tua
            </button>
            <button
              onClick={() => setTab("kids")}
              className={`px-6 py-3 rounded-full font-bold text-sm transition-all ${
                tab === "kids"
                  ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-md"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              🧒 Untuk Anak
            </button>
          </div>
        </div>

        {tab === "parents" ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {parentsBenefits.map((b, i) => (
              <div
                key={i}
                className="group bg-white rounded-2xl p-5 shadow-sm hover:shadow-xl border border-gray-100 hover:border-purple-200 transition-all hover:-translate-y-1"
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 flex-shrink-0 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center text-2xl group-hover:scale-110 group-hover:rotate-6 transition-transform">
                    {b.icon}
                  </div>
                  <p className="text-gray-700 font-medium pt-2">{b.text}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {kidsBenefits.map((b, i) => (
              <div
                key={i}
                className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-2xl p-5 border-2 border-orange-100 hover:border-orange-300 hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 flex-shrink-0 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-white shadow-md">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-800 font-semibold">{b}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
