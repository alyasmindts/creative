import { useState } from "react";

const faqs = [
  {
    q: "Untuk usia berapa workshop ini?",
    a: "Workshop Digital Creative Kids dirancang khusus untuk siswa Sekolah Dasar kelas 4, 5, dan 6 (usia 9-12 tahun). Materi dan metode disesuaikan dengan karakteristik dan kemampuan anak di rentang usia tersebut.",
  },
  {
    q: "Apakah anak saya yang belum pernah pakai Canva atau CapCut bisa ikut?",
    a: "Tentu bisa! Justru workshop ini cocok untuk pemula. Mentor akan membimbing dari nol — mulai dari cara install aplikasi, mengenal fitur dasar, hingga membuat karya pertama. Tidak perlu pengalaman sebelumnya.",
  },
  {
    q: "Berapa lama durasi workshop?",
    a: "Workshop berlangsung intensif selama 3,5 jam dalam satu hari. Dengan komposisi 20% teori singkat dan 80% praktik langsung, semua karya akan diselesaikan saat workshop berlangsung.",
  },
  {
    q: "Apa saja yang harus dibawa anak?",
    a: "Cukup membawa: 📱 Smartphone (Android/iPhone), 📷 Tripod HP, dan pastikan aplikasi Canva & CapCut sudah terinstall serta koneksi internet aktif. Semua aplikasi yang digunakan gratis.",
  },
  {
    q: "Apa yang akan dibawa pulang anak setelah workshop?",
    a: "Anak akan pulang membawa 3 karya nyata: (1) Video Presentation 30-60 detik, (2) Karya Digital berupa Twibbon & Design Canva, (3) Website Prestasi pribadi. Plus E-Sertifikat resmi dan dokumentasi kegiatan!",
  },
  {
    q: "Berapa biaya investasinya dan apakah ada biaya tambahan?",
    a: "Biaya investasi Rp 250.000 per siswa — sudah termasuk seluruh fasilitas: workshop 3,5 jam, pendampingan mentor, e-sertifikat, video, desain digital, website prestasi, dokumentasi, dan konsultasi. Tidak ada biaya tambahan.",
  },
  {
    q: "Bagaimana cara mendaftar?",
    a: "Pendaftaran sangat mudah! Cukup hubungi Kak Fani via WhatsApp di 089696153434. Tim kami akan membantu proses pendaftaran dari awal hingga konfirmasi.",
  },
  {
    q: "Apakah website prestasi bisa terus dipakai setelah workshop?",
    a: "Ya! Website prestasi yang dibuat anak dapat terus digunakan untuk mendokumentasikan perkembangan, prestasi, dan karya-karya baru. Cocok sebagai portofolio digital sejak usia dini.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-bold mb-4">
            ❓ PERTANYAAN UMUM
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4" style={{ fontFamily: "Fredoka" }}>
            Masih <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Bertanya-tanya?</span>
          </h2>
          <p className="text-lg text-gray-600">
            Berikut jawaban dari pertanyaan yang sering ditanyakan orang tua.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl overflow-hidden shadow-sm border-2 transition-all ${
                open === i ? "border-purple-300 shadow-lg" : "border-transparent hover:border-purple-100"
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center font-black text-sm transition-all ${
                    open === i
                      ? "bg-gradient-to-br from-purple-600 to-pink-600 text-white"
                      : "bg-purple-100 text-purple-600"
                  }`}>
                    {i + 1}
                  </div>
                  <span className="font-bold text-gray-900 text-sm sm:text-base">{f.q}</span>
                </div>
                <svg
                  className={`w-5 h-5 flex-shrink-0 text-purple-600 transition-transform ${open === i ? "rotate-180" : ""}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {open === i && (
                <div className="px-5 pb-5 pl-16">
                  <p className="text-gray-600 leading-relaxed">{f.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
