"use client";
import Link from "next/link";
export default function Home() {
  return (
    <main className="min-h-screen flex-items-center justify-center bg-gray-900 text-white">
      <div className="text-center">
      <h1 className="text-5xl font-bold m-4">Hello, Next.js!</h1>
      <p className="text-xl">Ini adalah halaman utama (Server Component)</p>
      <Link href="/about" className="mt-6 inline-block bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded-full transition-all" >
      Pergi ke Halaman About
      </Link>
      <button onClick={() => alert('Tombol ini di klik')} className="mt-4 px-4 py-2 bg-red-600 rounded text-white">Try it</button>
      </div>
    </main>
  )
}
