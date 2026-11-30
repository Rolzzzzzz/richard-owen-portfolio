// Interface strings in English and Bahasa Indonesia.
// Database content carries its own *En / *Id fields; use `pick()` for those.

export type Lang = "en" | "id";
export const LANG_COOKIE = "lang";

export function pick<T>(lang: Lang, en: T, id: T): T {
  return lang === "id" ? id : en;
}

export const dict = {
  en: {
    nav: { work: "Work", about: "About", journey: "Journey", contact: "Contact", cv: "Download CV" },
    hero: {
      greeting: "hello, i'm",
      role: "Front-end developer & designer",
      intro:
        "Computer Science student at BINUS University. I work where visual design and front-end code meet, and I bring three months of motion design experience to every interface I build.",
      based: "North Jakarta, Indonesia",
      scroll: "Scroll",
      available: "Open to internships and junior roles",
    },
    about: {
      title: "About",
      statement:
        "I enjoy working where design and code meet. On team projects I usually take the front end, turning the ideas we shape together into an interface people can actually use.",
      body: [
        "I also spent three months as a graphic and motion design intern at Centric Creative. That experience still shapes how I approach every project: start from the brief, sweat the typography, and make movement mean something.",
        "The best work I have been part of came from teams that shared feedback early and built on each other's strengths. That is the kind of teammate I try to be.",
      ],
      facts: [
        { k: "Studying", v: "Computer Science, BINUS University, 5th semester" },
        { k: "Previously", v: "Graphic & Motion Design Intern, Centric Creative" },
        { k: "Languages", v: "Indonesian (native), English (professional, BINUS Beelingua certified)" },
      ],
    },
    work: {
      title: "Selected work",
      lead: "Three projects, three different problems: a brand site, a machine learning tool, and a product people log into every day.",
      view: "View project",
      cursor: "View",
      live: "Visit live site",
      role: "My role",
      impact: "What it does",
      learned: "What I learned",
      stack: "Built with",
      gallery: "A closer look",
      next: "Next project",
      back: "All work",
    },
    skills: {
      title: "Skills",
      howTitle: "How I work",
      how: [
        { t: "Team first", d: "I would rather ask early and adjust than guess alone. Good results come from sharing work before it is finished and listening to what the team sees." },
        { t: "Design meets code", d: "I can move between a layout and its implementation, which helps designers and developers on a team meet in the middle." },
        { t: "Hands-on", d: "I learn by building the whole thing, then working out with the people around me which part of it we can make better." },
      ],
    },
    journey: { title: "Journey", work: "Experience", education: "Education" },
    contact: {
      title: "Let's build something together",
      lead: "I would love to hear about what your team is building. Send a message and I will reply by e-mail.",
      name: "Your name",
      email: "E-mail",
      company: "Company (optional)",
      message: "Message",
      send: "Send message",
      sending: "Sending…",
      sent: "Message sent. Thank you, I will get back to you soon.",
      error: "The message could not be sent. Check the fields and try again, or e-mail me directly.",
      direct: "Or reach me directly",
    },
    footer: { rights: "Designed and built by Richard Owen Lesmana.", top: "Back to top" },
    mail: { label: "Send an e-mail", gmail: "Open in Gmail", outlook: "Open in Outlook", app: "Use my mail app", copy: "Copy address", copied: "Copied", subject: "Hello Richard" },
    theme: { toDark: "Switch to dark mode", toLight: "Switch to light mode" },
    lang: { switch: "Bahasa Indonesia" },
    menu: { open: "Open menu", close: "Close menu" },
  },
  id: {
    nav: { work: "Karya", about: "Tentang", journey: "Perjalanan", contact: "Kontak", cv: "Unduh CV" },
    hero: {
      greeting: "halo, saya",
      role: "Front-end developer & desainer",
      intro:
        "Mahasiswa Ilmu Komputer di BINUS University. Saya bekerja di titik temu desain visual dan kode front-end, dan membawa pengalaman tiga bulan di motion design ke setiap antarmuka yang saya buat.",
      based: "Jakarta Utara, Indonesia",
      scroll: "Gulir",
      available: "Terbuka untuk magang dan posisi junior",
    },
    about: {
      title: "Tentang",
      statement:
        "Saya senang bekerja di titik temu desain dan kode. Di proyek tim, saya biasanya memegang front-end, mengubah ide yang kami bentuk bersama menjadi antarmuka yang benar-benar bisa dipakai.",
      body: [
        "Saya juga pernah magang tiga bulan sebagai desainer grafis dan motion di Centric Creative. Pengalaman itu masih membentuk cara saya mengerjakan setiap proyek: mulai dari brief, teliti soal tipografi, dan membuat setiap gerakan punya makna.",
        "Karya terbaik yang pernah saya ikuti lahir dari tim yang saling memberi masukan sejak awal dan saling melengkapi kekuatan. Itulah rekan tim yang ingin saya jadi.",
      ],
      facts: [
        { k: "Kuliah", v: "Ilmu Komputer, BINUS University, semester 5" },
        { k: "Sebelumnya", v: "Magang Desain Grafis & Motion, Centric Creative" },
        { k: "Bahasa", v: "Indonesia (bahasa ibu), Inggris (profesional, bersertifikat BINUS Beelingua)" },
      ],
    },
    work: {
      title: "Karya pilihan",
      lead: "Tiga proyek, tiga masalah berbeda: situs brand, alat machine learning, dan produk yang dipakai login setiap hari.",
      view: "Lihat proyek",
      cursor: "Lihat",
      live: "Buka situs live",
      role: "Peran saya",
      impact: "Apa yang dikerjakan",
      learned: "Yang saya pelajari",
      stack: "Dibangun dengan",
      gallery: "Lebih dekat",
      next: "Proyek berikutnya",
      back: "Semua karya",
    },
    skills: {
      title: "Keahlian",
      howTitle: "Cara saya bekerja",
      how: [
        { t: "Tim dulu", d: "Saya lebih memilih bertanya di awal lalu menyesuaikan, daripada menebak sendiri. Hasil yang baik datang dari berbagi pekerjaan sebelum selesai dan mendengarkan apa yang tim lihat." },
        { t: "Desain bertemu kode", d: "Saya bisa berpindah antara layout dan implementasinya, sehingga desainer dan developer di tim bisa bertemu di tengah." },
        { t: "Langsung praktik", d: "Saya belajar dengan membangun semuanya, lalu bersama orang-orang di sekitar saya mencari bagian mana yang bisa dibuat lebih baik." },
      ],
    },
    journey: { title: "Perjalanan", work: "Pengalaman", education: "Pendidikan" },
    contact: {
      title: "Mari membangun sesuatu bersama",
      lead: "Saya senang mendengar apa yang sedang dibangun tim Anda. Kirim pesan dan saya akan membalas lewat e-mail.",
      name: "Nama Anda",
      email: "E-mail",
      company: "Perusahaan (opsional)",
      message: "Pesan",
      send: "Kirim pesan",
      sending: "Mengirim…",
      sent: "Pesan terkirim. Terima kasih, saya akan segera membalas.",
      error: "Pesan gagal dikirim. Periksa isian lalu coba lagi, atau e-mail saya langsung.",
      direct: "Atau hubungi saya langsung",
    },
    footer: { rights: "Didesain dan dibangun oleh Richard Owen Lesmana.", top: "Kembali ke atas" },
    mail: { label: "Kirim e-mail", gmail: "Buka di Gmail", outlook: "Buka di Outlook", app: "Pakai aplikasi e-mail", copy: "Salin alamat", copied: "Tersalin", subject: "Halo Richard" },
    theme: { toDark: "Ganti ke mode gelap", toLight: "Ganti ke mode terang" },
    lang: { switch: "English" },
    menu: { open: "Buka menu", close: "Tutup menu" },
  },
} as const;

export type Dict = (typeof dict)["en"];
