import Image from "next/image";
import logoInfestXii from "./logos/logos-infest-xii.jpg";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="overflow-hidden glass-container flex w-full justify-between px-6 border-b-2 shadow-md border-slate-700">
        <Image
          src={logoInfestXii}
          className="ml-4 h-26 w-auto"
          alt="INFEST XII"
          priority
        />
        <nav className="hidden items-center gap-6 text-base text-slate-300 md:flex font-bold">
          <a className="hover:text-white" href="#Kompetisi">
            Kompetisi
          </a>
          <a className="hover:text-white" href="#Timeline">
            Timeline
          </a>
          <a className="hover:text-white" href="#Seminar Nasioanal">
            Seminar Nasional
          </a>
          <a className="hover:text-white" href="#contact">
            Kontak
          </a>
        </nav>
        <div className="flex items-center gap-4 border-slate-800">
          <a
            className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-200"
            href="#register"
          >
            Login
          </a>
        </div>
      </header>

      <div className="">

      </div>
      {/* <main>
       <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pb-16 pt-10 md:flex-row md:items-center">
         <div className="flex-1">
           <p className="mb-3 text-sm uppercase tracking-[0.2em] text-slate-400">
             Informatics Festival XII
           </p>
           <h1 className="text-4xl font-bold leading-tight md:text-5xl">
             Bangun Inovasi, Rayakan Teknologi.
           </h1>
           <p className="mt-5 max-w-xl text-base text-slate-300">
             INFEST XII menghadirkan rangkaian kompetisi, workshop, dan talkshow
             yang dirancang untuk pelajar dan mahasiswa yang ingin berkembang di
             dunia teknologi.
           </p>
           <div className="mt-8 flex flex-wrap gap-4">
             <a
               className="rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-400"
               href="#register"
             >
               Mulai Daftar
             </a>
             <a
               className="rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-slate-400"
               href="#about"
             >
               Lihat Detail
             </a>
           </div>
         </div>
         <div className="flex-1">
           <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-indigo-500/20 via-slate-900 to-slate-950 p-8">
             <div className="grid gap-6 sm:grid-cols-2">
               <div className="rounded-2xl bg-slate-900/70 p-5">
                 <p className="text-sm text-slate-400">Lokasi</p>
                 <p className="mt-2 text-lg font-semibold">Surabaya</p>
               </div>
               <div className="rounded-2xl bg-slate-900/70 p-5">
                 <p className="text-sm text-slate-400">Tanggal</p>
                 <p className="mt-2 text-lg font-semibold">20-28 April 2026</p>
               </div>
               <div className="rounded-2xl bg-slate-900/70 p-5">
                 <p className="text-sm text-slate-400">Kompetisi</p>
                 <p className="mt-2 text-lg font-semibold">6 Kategori</p>
               </div>
               <div className="rounded-2xl bg-slate-900/70 p-5">
                 <p className="text-sm text-slate-400">Peserta</p>
                 <p className="mt-2 text-lg font-semibold">1.000+</p>
               </div>
             </div>
           </div>
         </div>
        </section>
      
       <section id="about" className="mx-auto w-full max-w-6xl px-6 py-12">
         <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8 md:p-10">
           <h2 className="text-2xl font-semibold">Tentang INFEST XII</h2>
           <p className="mt-4 text-slate-300">
             Festival tahunan yang menggabungkan semangat kompetisi, kolaborasi,
             dan pembelajaran. Kami menghadirkan pembicara industri, mentor
             berpengalaman, serta kesempatan jejaring untuk seluruh peserta.
           </p>
         </div>
       </section>
       <section id="events" className="mx-auto w-full max-w-6xl px-6 py-12">
         <div className="flex flex-col gap-6">
           <h2 className="text-2xl font-semibold">Rangkaian Acara</h2>
           <div className="grid gap-6 md:grid-cols-3">
             {[
               {
                 title: "Competition",
                 desc: "Hackathon, UI/UX, CTF, dan lomba inovasi lainnya.",
               },
               {
                 title: "Workshop",
                 desc: "Sesi praktis untuk skill teknologi terkini.",
               },
               {
                 title: "Talkshow",
                 desc: "Insight karier dan tren industri dari para ahli.",
               },
             ].map((item) => (
               <div
                 key={item.title}
                 className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6"
               >
                 <h3 className="text-lg font-semibold">{item.title}</h3>
                 <p className="mt-3 text-sm text-slate-300">{item.desc}</p>
               </div>
             ))}
           </div>
         </div>
       </section>
       <section id="timeline" className="mx-auto w-full max-w-6xl px-6 py-12">
         <h2 className="text-2xl font-semibold">Timeline</h2>
         <div className="mt-6 grid gap-4 md:grid-cols-3">
           {[
             { date: "1-15 Maret", label: "Pendaftaran" },
             { date: "20 Maret", label: "Technical Meeting" },
             { date: "20-28 April", label: "Pelaksanaan" },
           ].map((item) => (
             <div
               key={item.label}
               className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
             >
               <p className="text-sm text-slate-400">{item.date}</p>
               <p className="mt-2 text-base font-semibold">{item.label}</p>
             </div>
           ))}
         </div>
       </section>
       <section
         id="register"
         className="mx-auto w-full max-w-6xl px-6 py-12"
       >
         <div className="rounded-3xl bg-indigo-500/20 p-8 md:p-10">
           <h2 className="text-2xl font-semibold">Siap bergabung?</h2>
           <p className="mt-3 max-w-2xl text-slate-200">
             Daftarkan timmu sekarang dan jadilah bagian dari festival teknologi
             terbesar tahun ini.
           </p>
           <div className="mt-6 flex flex-wrap gap-4">
             <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-200">
               Daftar Sekarang
             </button>
             <button className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:border-white">
               Unduh Guidebook
             </button>
           </div>
         </div>
       </section>
     </main>
     <footer
       id="contact"
       className="mx-auto w-full max-w-6xl px-6 pb-10 pt-4 text-sm text-slate-400"
     >
       <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
         <p>infest@kampus.ac.id</p>
         <p>Instagram: @infest.official</p>
       </div>
     </footer> */}
    </div>
  );
}
