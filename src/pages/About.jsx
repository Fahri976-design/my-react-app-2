import { FaReact, FaJava } from "react-icons/fa";

export default function About() {
  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Tentang Saya</h1>
      <p className="text-gray-700 mb-4">
        Siswa RPL yang belajar membuat aplikasi web dengan React dan Java.
      </p>

      <h2 className="text-2xl font-semibold mb-2">My Stack</h2>
      <div className="flex gap-6 text-5xl mt-4">
        <FaReact title="React" />
        <FaJava title="Java" />
      </div>
    </div>
  );
}