import notifAkademikImage from '../assets/images/NotifAkademik.jpeg'
import hadistkuImage from '../assets/images/Hadistku.jpeg'
import trekkoImage from '../assets/images/Trekko.jpeg'

export const projects = [
  {
    id: 'notif-akademik',
    title: 'Notif Akademik',
    externalUrl: null,
    category: 'Mobile Application',
    description:
      'Sistem notifikasi akademik real-time untuk mahasiswa yang mengintegrasikan jadwal kuliah, deadline tugas, dan pengumuman kampus dalam satu platform.',
    tech: ['Flutter', 'Dart', 'Local Notifications', ],
    image: notifAkademikImage,
    featured: true,
    caseStudy: true,
    status: 'Completed',
    role: 'Frontend Developer',
  },
  {
    id: 'Hadistku',
    title: 'Hadistku',
    externalUrl: 'https://play.google.com/store/apps/details?id=com.faiz.hadistku',
    category: 'Mobile Application',
    description:
      'Aplikasi mobile yang menyediakan koleksi hadist lengkap dengan fitur pencarian, bookmark, dan notifikasi harian untuk memudahkan pengguna dalam mengakses dan mempelajari hadist.',
    tech: ['Flutter', 'Dart', 'Supabase', 'REST API'],
    image: hadistkuImage,
    featured: true,
    caseStudy: true,
    status: 'Completed',
    role: 'Mobile Developer',
  },
  {
    id: 'Trekko',
    title: 'Trekko',
    externalUrl: null,
    category: 'Mobile Application',
    description:
      'TREKKO adalah aplikasi penyewaan perlengkapan mendaki gunung yang memudahkan pendaki mencari dan menyewa alat outdoor tanpa harus membelinya.',
    tech: ['Flutter', 'Dart', 'Firebase','imgBB','Shared Preferences'],
    image: trekkoImage,
    featured: true,
    caseStudy: true,
    status: 'Completed',
    role: 'Full Stack Developer',
  },
  // {
  //   id: 'Trekko',
  //   title: 'Trekko',
  //   category: 'Mobile Application',
  //   description:
  //     'TREKKO is a mountain hiking equipment rental application that helps hikers easily discover and rent a wide range of outdoor gear in a convenient and efficient way. TREKKO aims to make hiking more accessible and enjoyable without the need to purchase all the necessary equipment.',
  //   tech: ['Flutter', 'Dart', 'Firebase'],
  //   image: '.src/assets/images/Trekko.jpeg',
  //   featured: false,
  //   caseStudy: false,
  //   status: 'In Progress',
  //   role: 'Full Stack Developer',
  // },
]

export const featuredProjects = projects.filter((p) => p.featured)