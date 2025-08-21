// src/pages/About.jsx
export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh] text-center p-6">
      <h1 className="text-4xl font-bold mb-4">Halo, Saya Fahri 👋</h1>
      <p className="text-lg text-gray-600 mb-6">
        Selamat datang di website portofolio saya.  
        Website ini dibuat dengan React dan Tailwind CSS.
      </p>
      <a
        href="/about"
        className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700"
      >
        Lihat Tentang Saya
      </a>
    </div>
  );
}