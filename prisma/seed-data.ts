// Initial content for the database, taken from the CV & portfolio PDF.
// Used by `npm run db:seed`. After seeding, edit everything from /admin instead.

export const projects = [
  {
    slug: "shipdeckk",
    title: "ShipDecKK",
    categoryEn: "Maritime commerce website",
    categoryId: "Website niaga maritim",
    summaryEn:
      "A front-end website for a maritime dealership: visitors browse yachts, cargo ships and cruise liners, explore six services from sales to docking, and subscribe through a validated sign-up form. Built mobile-first, then scaled up to desktop.",
    summaryId:
      "Website front-end untuk dealer kapal: pengunjung bisa melihat yacht, kapal kargo, dan kapal pesiar, menjelajahi enam layanan dari penjualan sampai docking, lalu berlangganan lewat formulir yang tervalidasi. Dibangun mobile-first, lalu dikembangkan ke desktop.",
    contextEn: "Individual project, Human-Computer Interaction (Lab) final project, semester 2",
    contextId: "Proyek individu, tugas akhir Interaksi Manusia dan Komputer (Lab), semester 2",
    roleEn:
      "I designed and built the whole site myself, from layout, type and imagery to interaction and code, and wrote a functional report documenting every page.",
    roleId:
      "Saya mendesain dan membangun seluruh situs sendiri, mulai dari layout, tipografi, dan gambar sampai interaksi dan kode, serta menulis laporan fungsional untuk setiap halaman.",
    impactEn:
      "Five pages with their own styles and scripts, scroll-triggered animation and lazy-loaded images using the Intersection Observer API, a subscription form with real-time JavaScript validation and a confirmation state, and a hamburger menu for mobile.",
    impactId:
      "Lima halaman dengan style dan script masing-masing, animasi yang dipicu scroll dan gambar lazy-load memakai Intersection Observer API, formulir langganan dengan validasi JavaScript real-time beserta halaman konfirmasi, dan menu hamburger untuk mobile.",
    learnedEn:
      "This one taught me about weight. I leaned so hard on large photography and video that the site could not be pushed to GitHub. Since then I budget and compress assets before I start rather than after.",
    learnedId:
      "Proyek ini mengajarkan saya soal ukuran file. Saya terlalu banyak memakai foto dan video besar sampai situsnya tidak bisa di-push ke GitHub. Sejak itu saya menghitung dan mengompres aset sebelum mulai, bukan sesudahnya.",
    stack: "HTML, CSS, JavaScript, Intersection Observer, Netlify",
    liveUrl: "https://shipdeckk.netlify.app",
    repoUrl: null as string | null,
    cover: "/images/projects/shipdeckk/cover.jpg",
    gallery: [
      { src: "/images/projects/shipdeckk/fleet.jpg", kind: "desktop", captionEn: "Our Fleet: vessel cards with price, description and hover effects.", captionId: "Our Fleet: kartu kapal dengan harga, deskripsi, dan efek hover." },
      { src: "/images/projects/shipdeckk/services.jpg", kind: "desktop", captionEn: "Services: images reveal on hover, or on scroll on mobile.", captionId: "Services: gambar muncul saat hover, atau saat scroll di mobile." },
      { src: "/images/projects/shipdeckk/about.jpg", kind: "desktop", captionEn: "About Us: company story with fade-up animation.", captionId: "About Us: cerita perusahaan dengan animasi fade-up." },
      { src: "/images/projects/shipdeckk/subscribe.jpg", kind: "desktop", captionEn: "Subscribe: real-time form validation.", captionId: "Subscribe: validasi formulir secara real-time." },
      { src: "/images/projects/shipdeckk/mobile-home.jpg", kind: "mobile", captionEn: "Home on mobile.", captionId: "Halaman Home di mobile." },
      { src: "/images/projects/shipdeckk/mobile-fleet.jpg", kind: "mobile", captionEn: "Fleet cards resized for a narrow screen.", captionId: "Kartu armada yang disesuaikan untuk layar sempit." },
    ],
    year: "2025",
    order: 1,
  },
  {
    slug: "judol-comment-detector",
    title: "Judol Comment Detector",
    categoryEn: "Machine learning web app",
    categoryId: "Aplikasi web machine learning",
    summaryEn:
      "Indonesian YouTube comment sections are flooded with spam promoting illegal online gambling, known locally as judol. Our team built a Streamlit app that pulls a video's comment section and separates the gambling spam from the real conversation.",
    summaryId:
      "Kolom komentar YouTube Indonesia dibanjiri spam promosi judi online (judol). Tim kami membuat aplikasi Streamlit yang menarik seluruh komentar sebuah video lalu memisahkan spam judi dari percakapan yang asli.",
    contextEn: "Group project, Machine Learning (Lecture). Front-end and back-end",
    contextId: "Proyek kelompok, Machine Learning (Teori). Front-end dan back-end",
    roleEn:
      "Working with my team, I built the application around the model we trained together: the interface, the input flow, and the back-end wiring that turns a pasted YouTube link into two sorted tables, flagged and safe.",
    roleId:
      "Bersama tim, saya membangun aplikasi di sekitar model yang kami latih bersama: antarmuka, alur input, dan back-end yang mengubah link YouTube menjadi dua tabel terpisah, terdeteksi dan aman.",
    impactEn:
      "The app pairs the model with rule-based filtering, lets the user tune the confidence threshold, accepts an optional YouTube API key, and reports how many comments it pulled. It is deployed and public, so anyone can run it on a real video.",
    impactId:
      "Aplikasi ini menggabungkan model dengan rule-based filtering, membiarkan pengguna mengatur ambang keyakinan, menerima YouTube API key opsional, dan menampilkan jumlah komentar yang ditarik. Sudah di-deploy dan publik, jadi siapa pun bisa mencobanya di video asli.",
    learnedEn:
      "How much of a working product sits between a trained model and a user. Slow calls, empty results and malformed links were a large part of the work, and none of it showed up in the accuracy score.",
    learnedId:
      "Betapa banyak pekerjaan yang ada di antara model yang sudah dilatih dan penggunanya. Request yang lambat, hasil kosong, dan link yang salah format jadi bagian besar pekerjaan, dan tidak satu pun terlihat di skor akurasi.",
    stack: "Python, Machine Learning, Streamlit, YouTube Data API",
    liveUrl: "https://deteksi-judol-youtube-bertrand-marcel-owen.streamlit.app",
    repoUrl: null as string | null,
    cover: "/images/projects/judol/cover.jpg",
    gallery: [
      { src: "/images/projects/judol/interface.jpg", kind: "desktop", captionEn: "Paste any YouTube link, set the threshold, and pull the comments.", captionId: "Tempel link YouTube, atur threshold, lalu tarik komentarnya." },
      { src: "/images/projects/judol/cover.jpg", kind: "desktop", captionEn: "Flagged and safe comments, counted and shown side by side.", captionId: "Komentar judol dan aman, dihitung dan ditampilkan berdampingan." },
    ],
    year: "2025",
    order: 2,
  },
  {
    slug: "kerjain",
    title: "Kerjain",
    categoryEn: "Deep-work task manager",
    categoryId: "Task manager untuk deep work",
    summaryEn:
      "Kerjain is a task manager built around focus rather than list-keeping. It opens on a short focus list for the day, tracks how long you have actually spent in deep work, and sorts everything into separate spaces for work, personal and ideas.",
    summaryId:
      "Kerjain adalah task manager yang dibangun untuk fokus, bukan sekadar mencatat daftar. Aplikasi dibuka dengan daftar fokus harian yang singkat, mencatat berapa lama kamu benar-benar deep work, dan memisahkan semuanya ke ruang kerja, pribadi, dan ide.",
    contextEn: "Group project, front-end developer",
    contextId: "Proyek kelompok, front-end developer",
    roleEn:
      "As the front-end developer on the team, I built the client surface people actually touch: the dashboard, the focus list and its task rows, the spaces, and the navigation across inbox, projects, filters and archive.",
    roleId:
      "Sebagai front-end developer di tim, saya membangun semua bagian yang disentuh pengguna: dashboard, focus list beserta baris tugasnya, spaces, dan navigasi untuk inbox, projects, filters, dan archive.",
    impactEn:
      "The counters at the top of the dashboard read from live data rather than being decorative, and the app is deployed on Firebase Hosting with tasks stored in Firestore, so state survives a refresh and a sign-in.",
    impactId:
      "Counter di bagian atas dashboard membaca data live, bukan sekadar hiasan. Aplikasi di-deploy di Firebase Hosting dengan tugas tersimpan di Firestore, jadi data tetap ada setelah refresh dan login ulang.",
    learnedEn:
      "My first project in a component-based framework rather than hand-written pages, and the first where the data outlived the page. Thinking in components and state changed how I plan an interface.",
    learnedId:
      "Proyek pertama saya dengan framework berbasis komponen, bukan halaman yang ditulis manual, dan yang pertama di mana data bertahan lebih lama dari halamannya. Berpikir dalam komponen dan state mengubah cara saya merencanakan antarmuka.",
    stack: "React, TypeScript, Vite, Firebase Hosting, Firestore",
    liveUrl: "https://kerjain-c2336.web.app",
    repoUrl: null as string | null,
    cover: "/images/projects/kerjain/cover.jpg",
    gallery: [
      { src: "/images/projects/kerjain/cover.jpg", kind: "desktop", captionEn: "Daily counters for deep work, completed tasks, productivity and pending work, above the focus list.", captionId: "Counter harian untuk deep work, tugas selesai, produktivitas, dan tugas tertunda, di atas focus list." },
      { src: "/images/projects/kerjain/login.jpg", kind: "desktop", captionEn: "Sign-in screen. Tasks are tied to an account and stored in Firestore.", captionId: "Halaman login. Tugas terhubung ke akun dan tersimpan di Firestore." },
    ],
    year: "2025",
    order: 3,
  },
];

export const experiences = [
  {
    kind: "work",
    titleEn: "Graphic & Motion Graphic Design Intern",
    titleId: "Magang Desain Grafis & Motion Graphic",
    org: "Centric Creative",
    location: "Jakarta",
    periodEn: "3-month internship",
    periodId: "Magang 3 bulan",
    detailsEn: [
      "Produced static and motion graphic assets for client campaigns and social media content.",
      "Worked with the creative team to translate client briefs into on-brand layouts, typography and short-form animation.",
      "Delivered to publication deadlines, refining work through team reviews and client feedback.",
    ].join("\n"),
    detailsId: [
      "Membuat aset grafis statis dan motion graphic untuk kampanye klien dan konten media sosial.",
      "Bekerja dengan tim kreatif menerjemahkan brief klien menjadi layout, tipografi, dan animasi pendek yang sesuai brand.",
      "Menyelesaikan pekerjaan sesuai tenggat publikasi, menyempurnakannya lewat review tim dan masukan klien.",
    ].join("\n"),
    order: 1,
  },
  {
    kind: "education",
    titleEn: "Bachelor of Computer Science",
    titleId: "Sarjana Ilmu Komputer",
    org: "BINUS University",
    location: "Jakarta",
    periodEn: "2024 – present, 5th semester",
    periodId: "2024 – sekarang, semester 5",
    detailsEn:
      "Relevant coursework: Human-Computer Interaction, Machine Learning, Computer Vision, Deep Learning, Automata & Formal Languages.",
    detailsId:
      "Mata kuliah terkait: Interaksi Manusia dan Komputer, Machine Learning, Computer Vision, Deep Learning, Automata & Bahasa Formal.",
    order: 2,
  },
];

export const skillGroups = [
  { nameEn: "Programming", nameId: "Pemrograman", items: "Python, C, JavaScript, TypeScript, HTML, CSS", order: 1 },
  { nameEn: "Frameworks & tools", nameId: "Framework & tools", items: "React, Vite, Firebase, Streamlit, Git & GitHub", order: 2 },
  { nameEn: "Design", nameId: "Desain", items: "Adobe Photoshop, Illustrator, After Effects, Premiere Pro", order: 3 },
  { nameEn: "Soft skills", nameId: "Soft skills", items: "Teamwork & collaboration, Communication, Adaptability, Time management", order: 4 },
];
