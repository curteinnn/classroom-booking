const adminSections = [
  {
    id: "rooms",
    title: "Pengelolaan ruang",
    description: "Atur ketersediaan, kapasitas, dan data ruang.",
    icon: "M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6",
    accent: "text-blue-700 bg-blue-50",
    countKey: "rooms",
  },
  {
    id: "users",
    title: "Informasi pengguna",
    description: "Cari akun dan kelola status akses pengguna.",
    icon: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m6-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8m6 2a4 4 0 0 1 4 4v2",
    accent: "text-violet-700 bg-violet-50",
    countKey: "users",
  },
  {
    id: "bookings",
    title: "Informasi booking",
    description: "Tinjau permohonan dan status peminjaman ruang.",
    icon: "M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2",
    accent: "text-amber-700 bg-amber-50",
    countKey: "bookings",
  },
];

export default adminSections;
