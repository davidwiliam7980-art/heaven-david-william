/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BrowserRouter, Routes, Route, Link, useLocation, useParams } from 'react-router-dom';
import { 
  Target, 
  Users, 
  GraduationCap, 
  MapPin, 
  Phone, 
  Mail, 
  Star, 
  ChevronRight, 
  Menu, 
  X, 
  Award, 
  Heart, 
  ShieldCheck, 
  Clock, 
  School,
  Trophy,
  Lightbulb,
  Gamepad2,
  Send,
  Speech,
  Pencil,
  User,
  Home as HomeIcon,
  Volume2,
  VolumeX
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'AboutUs', href: '#about' },
    { name: 'PharmaChamp', href: '#champ' },
    { name: 'PharmaProgram', href: '#program' },
    { name: 'PharmaClass', href: '#class' },
    { name: 'FunLab', href: '#funlab' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-3 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group cursor-pointer" onClick={() => !isHome ? null : window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img 
            src="https://lh3.googleusercontent.com/d/1kg4ilGwNP1CYB5Ub81tU4cfv6crocH1L" 
            alt="Logo SMK Farmasi Surabaya" 
            className="h-12 w-auto object-contain transition-transform group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <span className={`font-headline font-extrabold text-xl tracking-tight text-slate-900`}>
            SMK <span className="text-blue-600">Farmasi</span> Surabaya
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={isHome ? link.href : `/${link.href}`} 
              className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors whitespace-nowrap"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-slate-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-8 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={isHome ? link.href : `/${link.href}`} 
                  onClick={() => setIsOpen(false)} 
                  className="block text-lg font-bold text-slate-700 hover:text-blue-600 py-2 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ subtitle, title, centered = false, light = false }) => (
  <div className={`mb-12 lg:mb-16 ${centered ? 'text-center' : ''}`}>
    <motion.span 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      className={`inline-block text-sm font-subhead font-black uppercase tracking-widest mb-3 ${light ? 'text-blue-200' : 'text-blue-600'}`}
    >
      {subtitle}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className={`text-3xl lg:text-5xl font-headline font-extrabold leading-tight ${light ? 'text-white' : 'text-slate-900'}`}
    >
      {title}
    </motion.h2>
  </div>
);

// --- Sections ---

const Home = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <section id="home" className="relative pt-32 lg:pt-48 pb-20 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-20 pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-400 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-400 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-8">
              <Award className="w-4 h-4" /> Sekolah Unggulan Nasional
            </div>
            <h1 className="text-5xl lg:text-7xl font-headline font-extrabold text-slate-900 leading-[1.1] mb-8">
              Welcome to SMK <span className="text-blue-600">Farmasi</span> Surabaya
            </h1>
            <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
              SMK Farmasi Surabaya hadir untuk mencetak tenaga kesehatan profesional yang kompeten, beretika, dan siap bersaing di era global.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#program" className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center gap-2 group">
                Lihat Program <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#about" className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all">
                Profil Sekolah
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://lh3.googleusercontent.com/d/1Ydy03IS1rozJ1YU_r0zN02iq0mGgAiv-" 
                alt="SMK Farmasi Surabaya Campus" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 hidden sm:block">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-2xl">
                  <ShieldCheck className="text-blue-600 w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Akreditasi</p>
                  <p className="text-slate-900 font-black text-xl">Grade A</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Corporate Values */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {[
            { icon: <Heart className="text-pink-500" />, title: "Santun", desc: "Menjunjung tinggi sikap sopan, etika, dan rasa saling menghargai dalam lingkungan pendidikan." },
            { icon: <Speech className="text-slate-900" />, title: "Cakap", desc: "Memiliki kemampuan akademik dan komunikasi yang baik dalam bidang kefarmasian." },
            { icon: <Pencil className="text-slate-900" />, title: "Terampil", desc: "Menguasai keterampilan praktik farmasi sesuai standar dunia kerja." },
            { icon: <User className="text-slate-900" />, title: "Mandiri", desc: "Mampu Berpikir dan bertindak secara mandiri serta bertanggung jawab." },
          ].map((val, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-50"
            >
              <div className="bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                {React.cloneElement(val.icon, { className: "w-8 h-8" })}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{val.title}</h3>
              <p className="text-slate-600 leading-relaxed">{val.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="bg-blue-900 rounded-[3rem] p-12 lg:p-20 text-white mb-32 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-800 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50" />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-12 text-center relative z-10">
            <div>
              <p className="text-5xl lg:text-7xl font-black mb-2">850+</p>
              <p className="text-blue-200 font-bold uppercase tracking-widest text-sm">Siswa Aktif</p>
            </div>
            <div>
              <p className="text-5xl lg:text-7xl font-black mb-2">92%</p>
              <p className="text-blue-200 font-bold uppercase tracking-widest text-sm">Diterima PTN</p>
            </div>
            <div className="col-span-2 lg:col-span-1">
              <p className="text-5xl lg:text-7xl font-black mb-2">120+</p>
              <p className="text-blue-200 font-bold uppercase tracking-widest text-sm">Wirausaha Muda</p>
            </div>
          </div>
        </div>

        {/* Location & Contact & Rating */}
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-10">
            <SectionHeading subtitle="Kontak & Lokasi" title="Kunjungi Sekolah Kami" />
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-xl text-blue-600"><MapPin /></div>
                <div>
                  <p className="font-bold text-slate-900 mb-1">Alamat Utama</p>
                  <p className="text-slate-600 mb-2">Jl. Kapasari No.3-5, Kapasari, Kec. Genteng. Surabaya, Jawa Timur 60273</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=Jl.+Kapasari+No.3-5,+Kapasari,+Kec.+Genteng.+Surabaya,+Jawa+Timur+60273" target="_blank" rel="noreferrer" className="text-blue-600 font-bold text-sm hover:underline flex items-center gap-1">
                    Buka di Google Maps <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-xl text-blue-600"><Phone /></div>
                <div>
                  <p className="font-bold text-slate-900 mb-1">Telepon</p>
                  <p className="text-slate-600">0813-1533-1971</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-xl text-blue-600"><Mail /></div>
                <div>
                  <p className="font-bold text-slate-900 mb-1">Email</p>
                  <p className="text-slate-600">smkfarmasi1971@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-100">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Berikan Tanggapan Anda</h3>
            <form className="space-y-6">
              <div className="flex gap-2 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className="transition-transform hover:scale-110"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(0)}
                  >
                    <Star className={`w-8 h-8 ${star <= (hover || rating) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'}`} />
                  </button>
                ))}
              </div>
              <textarea 
                className="w-full p-5 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-500 outline-none min-h-[120px]" 
                placeholder="Tulis pesan atau saran Anda..."
              />
              <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                Kirim Tanggapan <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const VideoProfile = () => {
  return (
    <div className="bg-blue-600 py-20 lg:py-32 overflow-hidden relative my-20 lg:my-32">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-20" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-400 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl opacity-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 lg:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl lg:text-5xl font-extrabold text-white mb-4"
          >
            Video Profil SMK Farmasi Surabaya
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="h-1.5 bg-yellow-400 mx-auto rounded-full"
          />
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-[900px] mx-auto"
        >
          <div className="aspect-video rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/20 relative group">
            <iframe 
              className="w-full h-full"
              src="https://www.youtube.com/embed/iAajx_mWHMY" 
              title="Video Profil SMK Farmasi Surabaya"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            />
            {/* Light overlay */}
            <div className="absolute inset-0 bg-blue-900/5 pointer-events-none group-hover:bg-transparent transition-colors duration-500" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const About = () => {
  const timeline = [
    { year: "1971", title: "Sekolah Asisten Apoteker", desc: "Dikenal sebagai Sekolah Asisten Apoteker (SAA) dan bangunan sekolah Tionghoa pertama di Surabaya" },
    { year: "1978", title: "Sekolah Menengah Farmasi", desc: "Seiring perkembangan kurikulum pendidikan, berubah menjadi Sekolah Menengah Farmasi (SMF) dan kemudian berkembang menjadi Sekolah Menengah Kejuruan (SMK)." },
    { year: "1978 - Sekarang", title: "Sekolah Farmasi Tertua di Surabaya", desc: "Sekolah ini berkembang menjadi SMK Farmasi dan dikenal sebagai salah satu sekolah farmasi tertua di Surabaya, yang telah meluluskan meluluskan lebih dari 4000 Asisten Tenaga Teknis Kefarmasian" },
  ];

  const orgData = {
    head: { name: "Hari Subagio, A.Md.Farm., S.Pd., MM", role: "Kepala Sekolah" },
    departments: [
      {
        leader: { name: "Diana Anggraeni, S.Si., Apt.", role: "Wakasek Kurikulum" },
        staff: [
          { name: "Kristiana, ST.", role: "Kepala Program Keahlian" },
          { name: "Zahrotun Nafisah, S.Pd", role: "Adm. Kurikulum" },
          { name: "Sutarti Nurahayu, S.Pd", role: "Persiapan dan Evaluasi Kegiatan KBM" },
          { name: "Elka Willian S., S.S., Gr", role: "Administrasi KBM" },
        ]
      },
      {
        leader: { name: "Indrawati, S.Si.", role: "Wakasek Kesiswaan" },
        staff: [
          { name: "Pitoyo Anang Yuniarto, S.Pd., MM., MPd", role: "Ketertiban & Arsip" },
          { name: "Nurhidayat Priyadmajati, S.Psi", role: "BK" },
          { name: "Apt. Yudith Febby M, S.Si., MM.", role: "Pembina OSIS" },
        ]
      },
      {
        leader: { name: "Radhitio Pandu Wicaksono, S.Ak.", role: "KEPALA URUSAN Tata Usaha" },
        staff: [
          { name: "Nur Eko Sucahyono, S.Si.", role: "Larasdikdudi & Hub Industri" },
          { name: "Nur Azizah S, Amd", role: "Adm. Umum" },
          { name: "Sophia Rachmi, S.Si Apt", role: "KEPALA URUSAN LABORATORIUM" },
          { name: "Andy Nuraeny C., SE", role: "Laboran" },
          { name: "Tirta Sukma Nur E., Amd", role: "Laboran" },
          { name: "Ira Puspajekti, S.T", role: "Kepegawaian" },
          { name: "Prasetyo Dwi Nurrohman Nugroho, S.Pd", role: "Kepala Perpus" },
          { name: "Muslichah, SKM., S.Pd", role: "Bendahara" },
          { name: "Jovan Wungkana", role: "Adm. Siswa Alat & IT" },
        ]
      },
      {
        leader: { name: "Muhammad Rizal, S.Kom", role: "KEPALA URUSAN Sarana & Prasarana" },
        staff: [
          { name: "Heru Sugiarto", role: "Koord. Sarana & Prasarana" },
        ]
      }
    ]
  };

  const OrgCard: React.FC<{ name: string, role: string, isLeader?: boolean }> = ({ name, role, isLeader = false }) => (
    <motion.a
      href="#"
      whileHover={{ y: -5, scale: 1.02 }}
      className={`block p-5 rounded-2xl shadow-sm border border-slate-100 transition-all text-center lg:text-left ${
        isLeader ? 'bg-blue-600 text-white shadow-blue-200 shadow-lg' : 'bg-white text-slate-900 hover:border-blue-200 hover:shadow-md'
      }`}
    >
      <h4 className={`text-base font-bold mb-1 leading-tight ${isLeader ? 'text-white' : 'text-slate-900'}`}>{name}</h4>
      <p className={`text-xs font-semibold uppercase tracking-wider ${isLeader ? 'text-blue-100' : 'text-blue-600'}`}>{role}</p>
    </motion.a>
  );

  return (
    <section id="about" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}>
            <SectionHeading subtitle="AboutUs" title="Mencetak Generasi Farmasi Surabaya Sejak 1971" />
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-3xl shadow-lg border-l-8 border-blue-500">
                <h4 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Target className="text-blue-600" /> Visi Kami
                </h4>
                <p className="text-slate-600 leading-relaxed italic">
                  "Menjadi SMK FARMASI Unggulan Pilihan Masyarakat di wilayah Indonesia."
                </p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-lg border-l-8 border-yellow-500">
                <h4 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <ShieldCheck className="text-yellow-600" /> Misi Kami
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Mendidik siswa Jujur, Santun, Cakap, Terampil dan Mandiri.
                </p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-lg border-l-8 border-blue-900">
                <h4 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Award className="text-blue-900" /> Motto Kami
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Mengutamakan pelayanan kepada siswa agar sukses belajar tepat waktu. Mengutamakan pelayanan kepada masyarakat yang membutuhkan pendidikan kefarmasian & lahan kerja dalam bidang kesehatan
                </p>
              </div>
            </div>
          </motion.div>
          <div className="relative">
            <img src="https://lh3.googleusercontent.com/d/1yLbDFMnEfQBzAC7MVMXkgN3khBY-00E6" className="rounded-[3rem] shadow-2xl" alt="School" referrerPolicy="no-referrer" />
            <div className="absolute -bottom-10 -left-10 bg-blue-600 text-white p-10 rounded-[2.5rem] shadow-2xl">
              <p className="text-5xl font-black mb-1">50+</p>
              <p className="text-blue-100 font-bold uppercase tracking-widest text-sm">Tahun Pengalaman</p>
            </div>
          </div>
        </div>
      </div>

      <VideoProfile />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Org Structure */}
        <div id="struktur" className="mb-32">
          <SectionHeading subtitle="COMPANY STRUCTURE" title="Manajemen & Tenaga Kependidikan" centered />
          
          <div className="space-y-16">
            {/* Level 1: Kepala Sekolah */}
            <div className="flex justify-center">
              <div className="w-full max-w-md">
                <OrgCard name={orgData.head.name} role={orgData.head.role} isLeader />
              </div>
            </div>

            {/* Level 2 & 3: Departments */}
            <div className="grid lg:grid-cols-2 gap-8">
              {orgData.departments.map((dept, idx) => (
                <div key={idx} className="space-y-6 bg-slate-100/50 p-6 lg:p-10 rounded-[3rem] border border-slate-200/50">
                  <OrgCard name={dept.leader.name} role={dept.leader.role} isLeader />
                  <div className="grid sm:grid-cols-2 gap-4">
                    {dept.staff.map((s, sIdx) => (
                      <OrgCard key={sIdx} name={s.name} role={s.role} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-32">
          <SectionHeading subtitle="OUR JOURNEY" title="Perjalanan SMK Farmasi" centered />
          <div className="relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-blue-100 -translate-y-1/2 hidden lg:block" />
            <div className="grid lg:grid-cols-3 gap-12 relative z-10">
              {timeline.map((item, i) => (
                <div key={i} className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 text-center lg:text-left">
                  <div className="bg-blue-600 text-white w-fit px-4 h-14 rounded-2xl flex items-center justify-center font-black text-xl mb-6 mx-auto lg:mx-0">
                    {item.year}
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Facilities */}
        <div>
          <SectionHeading subtitle="INFRASTRUCTURE" title="Fasilitas Belajar Modern" centered />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Lab Kimia", img: "https://lh3.googleusercontent.com/d/1Tr-LxdkiD4IiB5-QVCas8EqKNKepv6L1=s0" },
              { name: "Perpustakaan", img: "https://lh3.googleusercontent.com/d/1uY3HSti3ymdOcA5k3gvSRydLVtkRLBiH=s0" },
              { name: "Apotek Simulasi", img: "https://lh3.googleusercontent.com/d/1LAvZcffNIZEEY3e4Qn8FUSMn_K6G6gab=s0" },
              { name: "Podcast", img: "https://lh3.googleusercontent.com/d/1ZTSUftQD87uWd3XSLljwmVJ_3JZSvxHg=s0" },
            ].map((f, i) => (
              <div key={i} className="group relative rounded-3xl overflow-hidden shadow-lg h-64">
                <img src={f.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={f.name} referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent flex items-end p-6">
                  <p className="text-white font-bold text-lg">{f.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Main App ---

const FarmaChamp = () => {
  const achievements = [
    { 
      name: "Article", 
      achievement: "Mengukir Prestasi Bersama Siswa Farmasi", 
      img: "https://lh3.googleusercontent.com/d/1yr5AfGrfIflr10M1tIFMfcHT5PVjUUNR=s0", 
      desc: "SMK Farmasi Surabaya kembali mengukir prestasi membanggakan melalui siswanya di bidang kewirausahaan",
      link: "/article/prestasi-kewirausahaan"
    },
    { 
      name: "Article", 
      achievement: "Dari Limbah Pesisir Sampai Jadi Juara", 
      img: "https://lh3.googleusercontent.com/d/1ShSWn6Rx-Yz58QgrP_ib2_oXfzEBbNU5=s0", 
      desc: "Siti Aiza, dan Suryawati Somrok dari kelas 12 jurusan farmasi berhasil menunjukkan kemampuan terbaik mereka dalam berbagai kompetisi ilmiah.",
      link: "/article/prestasi-pesisir"
    },
  ];

  return (
    <section id="champ" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading subtitle="PHARMACHAMP" title="Prestasi & Kebanggaan Kami" centered />
        
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div className="bg-blue-50 p-10 rounded-[3rem] flex items-center gap-8">
            <div className="bg-blue-600 text-white p-6 rounded-3xl shadow-xl shadow-blue-200">
              <Award className="w-12 h-12" />
            </div>
            <div>
              <h4 className="text-2xl font-bold text-slate-900 mb-2">Akreditasi Sekolah</h4>
              <p className="text-slate-600 leading-relaxed">
                SMK Farmasi Surabaya mempertahankan predikat <span className="text-blue-600 font-bold">Akreditasi A (Unggul)</span> dari BAN-S/M dengan skor 98.
              </p>
            </div>
          </div>
          <div className="bg-yellow-50 p-10 rounded-[3rem] flex items-center gap-8">
            <div className="bg-yellow-500 text-slate-900 p-6 rounded-3xl shadow-xl shadow-yellow-200">
              <Trophy className="w-12 h-12" />
            </div>
            <div>
              <h4 className="text-2xl font-bold text-slate-900 mb-2">Sekolah Rujukan</h4>
              <p className="text-slate-600 leading-relaxed">
                Terpilih sebagai Sekolah Menengah Kejuruan Pusat Keunggulan (SMK PK) bidang Kesehatan.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {achievements.map((a, i) => (
            <motion.div key={i} whileHover={{ y: -10 }} className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-100 flex flex-col md:flex-row">
              <img src={a.img} className="w-full md:w-48 h-64 object-cover" alt={a.name} referrerPolicy="no-referrer" />
              <div className="p-8 flex flex-col">
                <h4 className="text-xl font-bold text-slate-900 mb-1">{a.name}</h4>
                <p className="text-blue-600 font-bold text-sm mb-4 uppercase tracking-widest">{a.achievement}</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">{a.desc}</p>
                <Link 
                  to={a.link} 
                  className="mt-auto text-blue-600 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all"
                >
                  Read More <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-slate-900 rounded-[3rem] p-12 lg:p-20 text-white">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6">Inspirasi Siswa: Perjalanan Menuju Juara</h3>
              <p className="text-slate-400 leading-relaxed mb-8">
                "Kunci sukses adalah disiplin dan rasa ingin tahu yang tinggi. Di SMK Farmasi Surabaya, saya mendapatkan dukungan penuh untuk mengeksplorasi potensi diri." - Alya Putri
              </p>
              <button className="bg-yellow-500 text-slate-900 px-8 py-4 rounded-2xl font-bold hover:bg-yellow-600 transition-all">Baca Artikel Lengkap</button>
            </div>
            <div className="relative">
              <img src="https://picsum.photos/seed/article/600/400" className="rounded-3xl shadow-2xl" alt="Article" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FarmaProgram = () => {
  const programs = [
    { title: "Keputrian", desc: "Pembinaan karakter dan keterampilan khusus bagi siswi muslimah.", icon: <Heart /> },
    { title: "Alumni Mengajar", desc: "Program sharing session dari alumni sukses di industri farmasi.", icon: <Users /> },
    { title: "Mega Project", desc: "Proyek kolaboratif antar jurusan untuk menciptakan inovasi produk.", icon: <Lightbulb /> },
    { title: "Penilaian Sumatif", desc: "Evaluasi belajar berbasis digital dan praktek laboratorium.", icon: <Award /> },
    { title: "Outing Class", desc: "Kunjungan industri ke pabrik farmasi dan rumah sakit ternama.", icon: <School /> },
  ];

  return (
    <section id="program" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading subtitle="PHARMAPROGRAM" title="Program Unggulan Sekolah" centered />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {programs.map((p, i) => (
            <motion.div key={i} whileHover={{ y: -10 }} className="bg-white p-10 rounded-[2.5rem] shadow-lg border border-slate-100">
              <div className="bg-blue-50 w-14 h-14 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
                {p.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{p.title}</h4>
              <p className="text-slate-600 text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-32">
          <div className="bg-blue-600 rounded-[3rem] p-12 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <h3 className="text-2xl font-bold mb-4">CSR: Community Service</h3>
            <p className="text-blue-100 leading-relaxed mb-8">
              Kami memberikan reward kepada guru berupa program <span className="font-bold">Capacity Building</span> ke luar negeri sebagai bentuk apresiasi dedikasi.
            </p>
            <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-all">Lihat Dokumentasi</button>
          </div>
          <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
            <h3 className="text-2xl font-bold mb-4">Reward Pendidik</h3>
            <p className="text-slate-400 leading-relaxed mb-8">
              Program pengembangan kompetensi berkelanjutan bagi tenaga pendidik melalui workshop dan sertifikasi internasional.
            </p>
            <button className="bg-yellow-500 text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-yellow-600 transition-all">Info Karir</button>
          </div>
        </div>

        {/* Article Section for PharmaProgram */}
        <div className="relative">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-yellow-500 text-slate-900 px-6 py-2 rounded-full text-xs font-black uppercase tracking-[0.2em] shadow-lg z-10">
            Article
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[4rem] border-2 border-slate-100 p-8 lg:p-12 shadow-2xl shadow-blue-900/5 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 group-hover:bg-yellow-50 transition-colors duration-500" />
            
            <div className="relative z-10 grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <h3 className="text-3xl lg:text-5xl font-headline font-black text-slate-900 leading-tight">
                  Ujian LSP, Tes Akhir yang Bawa Kamu Lebih Dekat ke Dunia Kefarmasian
                </h3>
                <p className="text-slate-500 text-lg leading-relaxed max-w-2xl whitespace-pre-line">
                  Apa yang kamu bayangkan saat mendengar Ujian LSP?
                  Takut? Bingung? Atau Pasrah?
                  Tenang, artikel kali ini bakalan bahas tuntas ujian tersebut!
                </p>
                <div className="pt-4">
                  <Link 
                    to="/article/program-highlight" 
                    className="inline-flex items-center gap-4 bg-slate-900 text-white px-10 py-5 rounded-3xl font-bold hover:bg-blue-600 hover:shadow-2xl hover:shadow-blue-200 transition-all group/btn"
                  >
                    Read More 
                    <div className="bg-white/20 p-2 rounded-xl group-hover/btn:bg-white group-hover/btn:text-blue-600 transition-colors">
                      <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </div>
              </div>
              
              <div className="lg:col-span-5">
                <div className="relative aspect-square lg:aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl transform lg:rotate-3 group-hover:rotate-0 transition-transform duration-700">
                  <img 
                    src="https://lh3.googleusercontent.com/d/1Z1Ti7e_yeO071AAwZXPm9XkO8qAD13Jl=s0" 
                    alt="Digital Learning" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FarmaClass = () => {
  const tips = [
    { 
      title: "3 Tipe Belajar Anti Stress Ala Gen-Z", 
      desc: (
        <>
          Pernah nggak sih kamu ngerasa <i>burnout</i> atau <i>stress</i> pas belajar?<br />
          Banyak yang harus diingat, dihafal, sampai dipraktikkan..
        </>
      ), 
      img: "https://lh3.googleusercontent.com/d/1mvmyBrkKm3njl1BoHVvHSSsCbdMiK8IU=s0",
      link: "/article/belajar-anti-stress"
    },
    { title: "Visual Storytelling", desc: "Menggunakan infografis untuk menjelaskan alur kerja obat.", img: "https://picsum.photos/seed/tip2/400/300" },
    { title: "Mind Mapping", desc: "Teknik menghafal nama latin obat dengan peta konsep kreatif.", img: "https://picsum.photos/seed/tip3/400/300" },
  ];

  return (
    <section id="class" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading subtitle="PHARMACLASS" title="Tips & Trick Mengajar Menyenangkan" centered />
        <div className="grid md:grid-cols-3 gap-8">
          {tips.map((t, i) => (
            <motion.div key={i} whileHover={{ y: -10 }} className="group bg-slate-50 rounded-[2.5rem] overflow-hidden border border-slate-100 flex flex-col">
              <div className="h-56 overflow-hidden">
                <img src={typeof t.img === 'string' ? t.img : ''} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={t.title} referrerPolicy="no-referrer" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h4 className="text-xl font-bold text-slate-900 mb-3">{t.title}</h4>
                <div className="text-slate-600 text-sm leading-relaxed mb-6">
                  {t.desc}
                </div>
                {t.link ? (
                  <Link to={t.link} className="mt-auto text-blue-600 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">Read More <ChevronRight className="w-4 h-4" /></Link>
                ) : (
                  <button className="mt-auto text-blue-600 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">Download Infografis <ChevronRight className="w-4 h-4" /></button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FunLab = () => {
  const [game, setGame] = useState<'word' | 'image' | 'whoisme' | 'race'>('word');
  const [wordInput, setWordInput] = useState('');
  const [wordMsg, setWordMsg] = useState('');
  
  // Who is me? Game State
  const [step, setStep] = useState<'start' | 'quiz' | 'result'>('start');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState<boolean | null>(null);

  // Race to Cure State
  const [racePos, setRacePos] = useState(0);
  const [raceLives, setRaceLives] = useState(3);
  const [raceScore, setRaceScore] = useState(0);
  const [diceRoll, setDiceRoll] = useState(1);
  const [diceFeedback, setDiceFeedback] = useState<string | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [diceSpinning, setDiceSpinning] = useState(false);
  const [activeTrap, setActiveTrap] = useState<{ q: string, a: string[], correct: number, type: 'obat' | 'diagnosis' | 'darurat' } | null>(null);
  const [raceTimer, setRaceTimer] = useState(10);
  const [raceFinished, setRaceFinished] = useState(false);
  const [raceGameOver, setRaceGameOver] = useState(false);
  const [raceFeedback, setRaceFeedback] = useState<boolean | null>(null);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);

  const raceQuestions = {
    obat: [
      { q: "Pasien demam → obat apa?", a: ["Paracetamol", "Antibiotik", "Vitamin"], correct: 0 },
      { q: "Pasien maag → obat apa?", a: ["Antasida", "Antibiotik", "Paracetamol"], correct: 0 },
      { q: "Batuk kering → obat?", a: ["Dextromethorphan", "Antasida", "Oralit"], correct: 0 },
      { q: "Sakit kepala → obat?", a: ["Paracetamol", "Antibiotik", "Obat tidur"], correct: 0 },
      { q: "Diare → obat?", a: ["Oralit", "Vitamin", "Antasida"], correct: 0 }
    ],
    diagnosis: [
      { q: "Flu diberi antibiotik", a: ["Benar", "Salah"], correct: 1 },
      { q: "Semua penyakit butuh antibiotik", a: ["Benar", "Salah"], correct: 1 },
      { q: "Obat boleh tanpa dosis", a: ["Benar", "Salah"], correct: 1 },
      { q: "Alergi obat bisa diabaikan", a: ["Benar", "Salah"], correct: 1 }
    ],
    darurat: [
      { q: "Pasien pingsan → tindakan pertama?", a: ["Periksa napas & kesadaran", "Langsung beri obat", "Biarkan saja"], correct: 0 },
      { q: "Luka berdarah ringan?", a: ["Bersihkan & tutup", "Biarkan", "Ditekan keras"], correct: 0 },
      { q: "Alergi obat?", a: ["Hentikan obat", "Tambah dosis", "Abaikan"], correct: 0 },
      { q: "Demam tinggi?", a: ["Kompres & obat", "Diamkan", "Air dingin langsung"], correct: 0 },
      { q: "Sesak napas?", a: ["Duduk & cari bantuan", "Tidurkan", "Minum air"], correct: 0 }
    ]
  };

  const raceGrid = {
    obat: [2, 7, 12, 17, 22],
    diagnosis: [4, 9, 14, 19],
    darurat: [5, 10, 15, 20, 24]
  };

  const raceSounds = useRef<Record<string, HTMLAudioElement>>({});

  useEffect(() => {
    // Preload sounds from provided Google Drive links
    const soundUrls = {
      roll: 'https://docs.google.com/uc?export=download&id=101N7YIZu7y7mK8v9qoO1tOZMHkQmfihh',
      move: 'https://docs.google.com/uc?export=download&id=14_ygCjXiBTvzbCRjMuZwUjko8UzESpBq',
      correct: 'https://docs.google.com/uc?export=download&id=1yOmiBVyOpfT8ftWeJwDUjarWqQ_i0SBU',
      wrong: 'https://docs.google.com/uc?export=download&id=1TH45kPDKgF1fFEb9BiAl8LyHpxkRWLhm',
      win: 'https://docs.google.com/uc?export=download&id=1gIiWnF-D9VIrv4QXzWiQQN0Kkj5FFZjj',
      lose: 'https://codeskulptor-demos.commondatastorage.googleapis.com/pyman/die.ogg' // Fallback for lose
    };

    Object.entries(soundUrls).forEach(([key, url]) => {
      const audio = new Audio();
      audio.src = url;
      audio.preload = 'auto';
      audio.volume = 0.4;
      // Add error listener to debug specific source issues
      audio.onerror = () => console.warn(`Sound load failed for ${key}: ${url}`);
      raceSounds.current[key] = audio;
    });

    // Cleanup
    return () => {
      Object.values(raceSounds.current).forEach(audio => {
        if (audio instanceof HTMLAudioElement) {
          audio.pause();
          audio.src = '';
        }
      });
      raceSounds.current = {};
    };
  }, []);

  const playRaceSound = (type: 'roll' | 'move' | 'correct' | 'wrong' | 'win' | 'lose') => {
    if (!isSoundEnabled) return;
    const audio = raceSounds.current[type];
    if (audio) {
      // Check if audio has a source and is ready
      if (audio.readyState >= 2) {
        audio.currentTime = 0;
        audio.play().catch(err => console.warn(`Playback blocked or interrupted for ${type}:`, err));
      } else {
        // Fallback: reload and attempt play if not ready
        audio.load();
        audio.play().catch(() => {});
      }
    }
  };

  useEffect(() => {
    let interval: any;
    if (activeTrap?.type === 'darurat' && raceTimer > 0 && raceFeedback === null) {
      interval = setInterval(() => setRaceTimer(prev => prev - 1), 1000);
    } else if (raceTimer === 0 && activeTrap?.type === 'darurat' && raceFeedback === null) {
      handleRaceChoice(-1); // Timeout
    }
    return () => clearInterval(interval);
  }, [raceTimer, activeTrap, raceFeedback]);

  const rollDice = () => {
    if (isRolling || raceFinished || raceGameOver || activeTrap) return;
    setIsRolling(true);
    setDiceSpinning(true);
    setDiceFeedback(null);
    playRaceSound('roll');
    let rolls = 0;
    const interval = setInterval(() => {
      setDiceRoll(Math.floor(Math.random() * 6) + 1);
      rolls++;
      if (rolls > 15) {
        clearInterval(interval);
        const finalVal = Math.floor(Math.random() * 6) + 1;
        setDiceRoll(finalVal);
        setDiceSpinning(false);
        
        setTimeout(() => {
          if (racePos + finalVal > 25) {
            setDiceFeedback("Angka dadu terlalu besar, pion tetap di tempat.");
            setIsRolling(false);
          } else {
            movePawn(finalVal).then(() => {
              setIsRolling(false);
            });
          }
        }, 1000);
      }
    }, 80);
  };

  const movePawn = async (steps: number) => {
    let current = racePos;
    for (let i = 0; i < steps; i++) {
      if (current >= 25) break;
      current++;
      setRacePos(current);
      playRaceSound('move');
      await new Promise(resolve => setTimeout(resolve, 300));
    }

    if (current >= 25) {
      setRaceFinished(true);
      playRaceSound('win');
    } else {
      let type: 'obat' | 'diagnosis' | 'darurat' | null = null;
      if (raceGrid.obat.includes(current)) type = 'obat';
      else if (raceGrid.diagnosis.includes(current)) type = 'diagnosis';
      else if (raceGrid.darurat.includes(current)) type = 'darurat';

      if (type) {
        const qList = raceQuestions[type];
        const randomQ = qList[Math.floor(Math.random() * qList.length)];
        setActiveTrap({ ...randomQ, type });
        setRaceTimer(10);
      }
    }
  };

  const handleRaceChoice = (index: number) => {
    if (!activeTrap || raceFeedback !== null) return;
    
    const isCorrect = index === activeTrap.correct;
    setRaceFeedback(isCorrect);
    playRaceSound(isCorrect ? 'correct' : 'wrong');

    setTimeout(async () => {
      const type = activeTrap.type;
      setActiveTrap(null);
      setRaceFeedback(null);

      if (isCorrect) {
        if (type === 'obat') {
          await movePawn(2);
        } else if (type === 'darurat') {
          setRaceScore(prev => prev + 10);
        }
      } else {
        if (type === 'diagnosis') {
          // Move back 2 steps
          let current = racePos;
          for (let i = 0; i < 2; i++) {
            if (current <= 1) break;
            current--;
            setRacePos(current);
            await new Promise(resolve => setTimeout(resolve, 300));
          }
        } else if (type === 'darurat') {
          setRaceLives(prev => {
            const next = prev - 1;
            if (next <= 0) {
              setRaceGameOver(true);
              playRaceSound('lose');
            }
            return next;
          });
        }
      }
    }, 2000);
  };

  const resetRace = () => {
    setRacePos(0);
    setRaceLives(3);
    setRaceScore(0);
    setRaceFinished(false);
    setRaceGameOver(false);
    setActiveTrap(null);
  };

  const tebakKata = { word: "PARACETAMOL", hint: "Obat penurun panas paling populer." };
  const tebakGambar = { answer: "MIKROSKOP", hint: "Alat untuk melihat benda sangat kecil.", img: "https://picsum.photos/seed/microscope/400/300" };

  const questions = [
    {
      question: "Di laboratorium, saya sering dipakai setelah larutan ditakar di beaker glass. Saya lebih tepat untuk mengukur volume cairan karena punya skala detail. Saya tinggi dan transparan. Apakah saya?",
      options: [
        { id: 'a', img: "https://i.pinimg.com/1200x/37/bd/f6/37bdf6d21aa77dde2aa5484425631abb.jpg", label: "Beaker Glass" },
        { id: 'b', img: "https://i.pinimg.com/1200x/56/64/c7/5664c7f51a65e6027c88ef6d9627e3ee.jpg", label: "Gelas Ukur" },
        { id: 'c', img: "https://i.pinimg.com/736x/50/f6/d1/50f6d121cf46499852c8d5236bad2a30.jpg", label: "Erlenmeyer" }
      ],
      correct: 'b'
    },
    {
      question: "Saya adalah alat listrik yang biasa ditemukan di laboratorium. Di dalam saya ada air yang dipanaskan untuk menjaga suhu larutan tetap stabil. Saya sering dipakai saat menghangatkan sampel atau melarutkan bahan yang sensitif terhadap panas langsung. Apakah saya?",
      options: [
        { id: 'a', img: "https://i.pinimg.com/736x/25/11/bc/2511bcea3eefc7e3d67635d92b7192a6.jpg", label: "Water Bath" },
        { id: 'b', img: "https://i.pinimg.com/1200x/00/22/ca/0022ca30378e32a230b7bcdfb54b837d.jpg", label: "Beaker Glass" },
        { id: 'c', img: "https://i.pinimg.com/736x/91/2e/92/912e92f1ad0059bf4123624cb3d3986d.jpg", label: "Gelas Ukur" }
      ],
      correct: 'a'
    },
    {
      question: "Saya berbentuk tabung atau kamar tertutup yang bisa dipanaskan dengan tekanan tinggi. Tujuan utama saya adalah memastikan alat dan bahan bebas mikroorganisme sebelum digunakan. Apa nama saya?",
      options: [
        { id: 'a', img: "https://i.pinimg.com/1200x/9c/58/3f/9c583f9c31dc672a5b0e6ae8a244f491.jpg", label: "Autoclave" },
        { id: 'b', img: "https://i.pinimg.com/1200x/e0/19/ae/e019aef68238b8f2847d9747076996ee.jpg", label: "Tabung Reaksi" },
        { id: 'c', img: "https://i.pinimg.com/1200x/8c/50/83/8c508340fbb90b7ce654b578e4af9a88.jpg", label: "Erlenmeyer" }
      ],
      correct: 'a'
    },
    {
      question: "Di laboratorium farmasi, saya sering dipakai untuk menghancurkan tablet obat menjadi serbuk sebelum ditimbang atau diuji. Saya berbentuk seperti mangkuk kecil dan dipakai dengan alu. Apa nama saya?",
      options: [
        { id: 'a', img: "https://i.pinimg.com/1200x/3e/4b/1a/3e4b1a7b83c1430f73f4921cce279bca.jpg", label: "Mortar & Pestle" },
        { id: 'b', img: "https://i.pinimg.com/736x/79/59/22/795922ac7e4031718bd48302afa2b541.jpg", label: "Beaker Glass" },
        { id: 'c', img: "https://i.pinimg.com/736x/63/67/1f/63671f400a6dc530019bfd40a532835d.jpg", label: "Gelas Ukur" }
      ],
      correct: 'a'
    },
    {
      question: "Saya adalah pipet kecil yang berfungsi untuk meneteskan cairan dalam jumlah sangat sedikit, misalnya 1 tetes atau beberapa tetes reagen. Saya sering digunakan dalam praktikum kimia dan biologi. Apakah saya?",
      options: [
        { id: 'a', img: "https://5.imimg.com/data5/XI/GO/MY-4216328/pipette-calibration-services-500x500.jpg", label: "Pipet Tetes" },
        { id: 'b', img: "https://i.pinimg.com/1200x/a2/1e/0e/a21e0ef4dda93551d73c172319e797ec.jpg", label: "Erlenmeyer" },
        { id: 'c', img: "https://img.freepik.com/premium-photo/pipette-with-wooden-cover-dropper-cosmetics-gel-top-view-liquid-cosmetic-macro-photography-beautiful-metallic-background-copy-space-text_511816-743.jpg?w=2000", label: "Tabung Reaksi" }
      ],
      correct: 'a'
    }
  ];

  const handleAnswer = (id: string) => {
    const isCorrect = id === questions[currentQuestion].correct;
    if (isCorrect) setScore(score + 20);
    setShowFeedback(isCorrect);

    setTimeout(() => {
      setShowFeedback(null);
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setStep('result');
      }
    }, 1500);
  };

  const resetWhoIsMe = () => {
    setStep('quiz');
    setCurrentQuestion(0);
    setScore(0);
    setShowFeedback(null);
  };

  const checkWord = (e: React.FormEvent) => {
    e.preventDefault();
    if (wordInput.toUpperCase() === tebakKata.word) {
      setWordMsg("🎉 Benar! Anda jenius farmasi!");
    } else {
      setWordMsg("❌ Salah, coba lagi ya!");
    }
  };

  return (
    <section id="funlab" className="section-padding bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading subtitle="FunLab" title="Belajar Sambil Bermain" centered light />
        
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button 
            onClick={() => setGame('word')}
            className={`px-8 py-3 rounded-xl font-bold transition-all ${game === 'word' ? 'bg-yellow-500 text-slate-900' : 'bg-blue-800 text-blue-200'}`}
          >
            Tebak Kata
          </button>
          <button 
            onClick={() => setGame('image')}
            className={`px-8 py-3 rounded-xl font-bold transition-all ${game === 'image' ? 'bg-yellow-500 text-slate-900' : 'bg-blue-800 text-blue-200'}`}
          >
            Tebak Gambar
          </button>
          <button 
            onClick={() => setGame('whoisme')}
            className={`px-8 py-3 rounded-xl font-bold transition-all ${game === 'whoisme' ? 'bg-yellow-500 text-slate-900' : 'bg-blue-800 text-blue-200'}`}
          >
            Who is me?
          </button>
          <button 
            onClick={() => setGame('race')}
            className={`px-8 py-3 rounded-xl font-bold transition-all ${game === 'race' ? 'bg-yellow-500 text-slate-900' : 'bg-blue-800 text-blue-200'}`}
          >
            Race to Cure
          </button>
        </div>

        <div className="max-w-4xl mx-auto bg-white text-slate-900 p-6 md:p-10 rounded-[3rem] shadow-2xl min-h-[500px] flex flex-col justify-center">
          {game === 'word' && (
            <div className="text-center">
              <Gamepad2 className="w-16 h-16 text-blue-600 mx-auto mb-6" />
              <h4 className="text-2xl font-bold mb-4">Tebak Nama Obat</h4>
              <p className="text-slate-500 mb-8 italic">" {tebakKata.hint} "</p>
              <form onSubmit={checkWord} className="space-y-6">
                <input 
                  type="text" 
                  value={wordInput}
                  onChange={(e) => setWordInput(e.target.value)}
                  className="w-full p-5 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-500 outline-none text-center text-2xl font-black tracking-widest"
                  placeholder="Ketik Jawaban..."
                />
                <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all">Cek Jawaban</button>
              </form>
              {wordMsg && <p className="mt-6 font-bold text-lg">{wordMsg}</p>}
            </div>
          )}

          {game === 'image' && (
            <div className="text-center">
              <img src={tebakGambar.img} className="w-full h-48 object-cover rounded-2xl mb-6 grayscale blur-sm hover:grayscale-0 hover:blur-none transition-all duration-500" alt="Guess" referrerPolicy="no-referrer" />
              <h4 className="text-2xl font-bold mb-4">Alat Laboratorium Apa Ini?</h4>
              <p className="text-slate-500 mb-8 italic">" {tebakGambar.hint} "</p>
              <p className="text-blue-600 font-bold">Arahkan kursor ke gambar untuk melihat lebih jelas!</p>
            </div>
          )}

          {game === 'whoisme' && (
            <div className="w-full">
              {step === 'start' && (
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto">
                    <Speech className="w-10 h-10 text-yellow-600" />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900">Who is me?</h4>
                  <p className="text-slate-600">
                    Pecahkan teka-teki alat laboratorium melalui deskripsi singkat!
                  </p>
                  <button 
                    onClick={() => setStep('quiz')}
                    className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-all shadow-lg"
                  >
                    Mulai Bermain
                  </button>
                </div>
              )}

              {step === 'quiz' && (
                <div className="space-y-8">
                  <div className="flex justify-between items-center text-xs font-bold text-blue-600 uppercase tracking-widest">
                    <span>Soal {currentQuestion + 1} / {questions.length}</span>
                    <span>Skor: {score}</span>
                  </div>

                  <h2 className="text-xl md:text-2xl font-bold text-slate-900 leading-relaxed italic text-center">
                    "{questions[currentQuestion].question}"
                  </h2>

                  <div className="grid grid-cols-3 gap-4">
                    {questions[currentQuestion].options.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => !showFeedback && handleAnswer(option.id)}
                        disabled={showFeedback !== null}
                        className={`relative group rounded-2xl overflow-hidden border-2 transition-all ${
                          showFeedback !== null && option.id === questions[currentQuestion].correct 
                            ? 'border-green-500 ring-4 ring-green-100' 
                            : showFeedback !== null && option.id !== questions[currentQuestion].correct
                            ? 'border-red-100 opacity-50'
                            : 'border-slate-100 hover:border-blue-400'
                        }`}
                      >
                        <img 
                          src={option.img} 
                          alt={option.label}
                          className="w-full aspect-square object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </button>
                    ))}
                  </div>

                  <AnimatePresence>
                    {showFeedback !== null && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`text-center py-3 rounded-xl font-bold ${
                          showFeedback ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {showFeedback ? 'Benar! 🎉' : 'Kurang Tepat! 😅'}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {step === 'result' && (
                <div className="text-center space-y-6">
                  <Trophy className="w-16 h-16 text-yellow-500 mx-auto" />
                  <h4 className="text-3xl font-bold text-slate-900">Selesai!</h4>
                  <p className="text-slate-600 text-lg">
                    Skor Akhir: <span className="text-blue-600 font-black text-2xl">{score}</span> / 100
                  </p>
                  {(score === 20 || score === 40) && (
                    <p className="text-orange-500 font-bold italic animate-bounce">
                      "Ayo semangat.... coba lagi kamu pasti bisa..!!"
                    </p>
                  )}
                  <button 
                    onClick={resetWhoIsMe}
                    className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-all"
                  >
                    Main Lagi
                  </button>
                </div>
              )}
            </div>
          )}

          {game === 'race' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <User className="text-blue-600 w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Status Pasien</p>
                    <div className="flex items-center gap-4">
                      <p className="text-xl font-black text-slate-900 leading-none">Kotak {racePos}</p>
                      <div className="h-4 w-px bg-slate-200" />
                      <div className="flex gap-1">
                        {[...Array(3)].map((_, i) => (
                          <Heart key={i} className={`w-4 h-4 ${i < raceLives ? 'text-red-500 fill-red-500' : 'text-slate-200'}`} />
                        ))}
                      </div>
                      <div className="h-4 w-px bg-slate-200" />
                      <p className="text-sm font-bold text-blue-600">Skor: {raceScore}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  {/* Sound Toggle */}
                  <button 
                    onClick={() => setIsSoundEnabled(!isSoundEnabled)}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                      isSoundEnabled ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'
                    }`}
                    title={isSoundEnabled ? "Mute Sound" : "Unmute Sound"}
                  >
                    {isSoundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                  </button>

                  {/* Heart Rate Dice Container */}
                  <div className="relative w-24 h-24 bg-slate-900 rounded-2xl p-2 border-4 border-slate-800 shadow-inner overflow-hidden flex flex-col items-center justify-center">
                    <div className="absolute inset-0 opacity-10 pointer-events-none">
                      <svg viewBox="0 0 100 100" className="w-full h-full stroke-green-500 stroke-1 fill-none">
                        <path d="M 0 50 L 20 50 L 30 20 L 40 80 L 50 40 L 60 60 L 70 50 L 100 50" />
                      </svg>
                    </div>
                    <motion.div 
                      key={diceRoll}
                      animate={diceSpinning ? { 
                        rotate: [0, 90, 180, 270, 360], 
                        scale: [1, 1.2, 1],
                        transition: { duration: 0.1, repeat: Infinity, ease: "linear" }
                      } : { scale: 1.1, rotate: 0 }}
                      className="z-10 w-12 h-12 grid grid-cols-3 grid-rows-3 gap-1 p-1 bg-white rounded-lg shadow-lg"
                    >
                      {/* Dice Pips Logic */}
                      {[...Array(9)].map((_, i) => {
                        const showPip = 
                          (diceRoll === 1 && i === 4) ||
                          (diceRoll === 2 && (i === 2 || i === 6)) ||
                          (diceRoll === 3 && (i === 2 || i === 4 || i === 6)) ||
                          (diceRoll === 4 && (i === 0 || i === 2 || i === 6 || i === 8)) ||
                          (diceRoll === 5 && (i === 0 || i === 2 || i === 4 || i === 6 || i === 8)) ||
                          (diceRoll === 6 && (i === 0 || i === 2 || i === 3 || i === 5 || i === 6 || i === 8));
                        
                        return (
                          <div key={i} className="flex items-center justify-center">
                            {showPip && <div className="w-2 h-2 bg-slate-900 rounded-full" />}
                          </div>
                        );
                      })}
                    </motion.div>
                  </div>

                  <button 
                    onClick={rollDice}
                    disabled={isRolling || raceFinished || raceGameOver || !!activeTrap}
                    className="bg-blue-600 text-white px-8 h-14 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg active:scale-95 disabled:opacity-50 disabled:grayscale"
                  >
                    PUTAR DADU
                  </button>
                </div>
              </div>

              {diceFeedback && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-orange-50 border border-orange-100 text-orange-700 px-6 py-3 rounded-2xl text-center text-sm font-bold"
                >
                  {diceFeedback}
                </motion.div>
              )}

              {/* Race Board */}
              <div className="grid grid-cols-5 gap-3 max-w-2xl mx-auto">
                {/* Start Square (0) */}
                <div 
                  className={`aspect-square rounded-2xl flex flex-col items-center justify-center text-[10px] font-black relative transition-all duration-700 border-2 ${
                    racePos === 0 ? 'bg-blue-600 text-white shadow-2xl scale-110 z-20 border-blue-400' : 
                    'bg-slate-800 text-white border-slate-700'
                  }`}
                >
                  <HomeIcon className="w-4 h-4 mb-1" />
                  START
                  {racePos === 0 && (
                    <motion.div 
                      layoutId="race-pawn" 
                      className="absolute -top-4 -right-4 bg-white p-1 rounded-full shadow-lg border-2 border-blue-600 z-30"
                    >
                      <User className="w-6 h-6 text-blue-600" />
                    </motion.div>
                  )}
                </div>

                {Array.from({ length: 25 }).map((_, i) => {
                  const squareNum = i + 1;
                  let trapType: string | null = null;
                  if (raceGrid.obat.includes(squareNum)) trapType = 'OBAT';
                  else if (raceGrid.diagnosis.includes(squareNum)) trapType = 'DIAGNOSIS';
                  else if (raceGrid.darurat.includes(squareNum)) trapType = 'DARURAT';
                  
                  const isCurrent = racePos === squareNum;
                  const isFinish = squareNum === 25;
                  
                  return (
                    <div 
                      key={i}
                      className={`aspect-square rounded-2xl flex items-center justify-center text-sm font-black relative transition-all duration-700 border-2 ${
                        isCurrent ? 'bg-blue-600 text-white shadow-2xl scale-110 z-20 border-blue-400' : 
                        isFinish ? 'bg-yellow-400 text-slate-900 border-yellow-500 shadow-lg' :
                        trapType === 'OBAT' ? 'bg-green-50 text-green-700 border-green-200' :
                        trapType === 'DIAGNOSIS' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                        trapType === 'DARURAT' ? 'bg-red-50 text-red-700 border-red-200' :
                        'bg-slate-50 text-slate-400 border-slate-100'
                      }`}
                    >
                      {isFinish ? <Trophy className="w-5 h-5" /> : squareNum}
                      {isCurrent && (
                        <motion.div 
                          layoutId="race-pawn" 
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                          className="absolute -top-6 bg-white p-2 rounded-full shadow-2xl border-2 border-blue-600 z-50"
                        >
                          <User className="w-6 h-6 text-blue-600 fill-blue-100" />
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-blue-600 rotate-45" />
                        </motion.div>
                      )}
                      {trapType && !isCurrent && (
                        <div className={`absolute top-2 right-2 w-3 h-3 rounded-full animate-pulse ${
                          trapType === 'OBAT' ? 'bg-green-500' : 
                          trapType === 'DIAGNOSIS' ? 'bg-orange-500' : 
                          'bg-red-500'
                        }`} title={trapType} />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Trap Modal Overlay */}
              <AnimatePresence>
                {activeTrap && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-md"
                  >
                    <motion.div 
                      initial={{ scale: 0.9, y: 50 }}
                      animate={{ scale: 1, y: 0 }}
                      className="bg-white w-full max-w-lg rounded-[3rem] p-10 shadow-2xl text-center relative overflow-hidden"
                    >
                      <div className={`inline-block px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-8 ${
                        activeTrap.type === 'obat' ? 'bg-green-100 text-green-700' : 
                        activeTrap.type === 'diagnosis' ? 'bg-orange-100 text-orange-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {activeTrap.type === 'obat' ? 'Pilih Obat Tepat' : activeTrap.type === 'diagnosis' ? 'Salah Diagnosis' : 'Kasus Darurat'}
                      </div>
                      
                      {activeTrap.type === 'darurat' && (
                        <div className="mb-8 flex flex-col items-center">
                          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: '100vw' }}
                              animate={{ width: `${(raceTimer / 10) * 100}%` }}
                              className="h-full bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.5)]"
                            />
                          </div>
                          <span className="text-xs font-black text-slate-400 mt-3 flex items-center gap-2">
                            <Clock className="w-3 h-3" /> WAKTU TERSISA: {raceTimer} DETIK
                          </span>
                        </div>
                      )}

                      <h3 className="text-2xl font-black text-slate-900 mb-8 leading-tight">
                        "{activeTrap.q}"
                      </h3>

                      <div className="grid gap-3">
                        {activeTrap.a.map((opt, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleRaceChoice(idx)}
                            disabled={raceFeedback !== null}
                            className={`w-full p-5 rounded-2xl font-bold text-left transition-all border-2 ${
                              raceFeedback === null ? 'bg-slate-50 border-slate-100 hover:border-blue-500 hover:bg-white' :
                              idx === activeTrap.correct ? 'bg-green-100 border-green-500 text-green-700' :
                              (raceFeedback === false && idx !== activeTrap.correct) ? 'opacity-50 border-slate-100' : 'bg-slate-50 border-slate-100'
                            }`}
                          >
                            <span className="mr-4 opacity-30">{String.fromCharCode(65 + idx)}.</span>
                            {opt}
                          </button>
                        ))}
                      </div>

                      {raceFeedback !== null && (
                        <p className={`mt-6 font-black text-lg ${raceFeedback ? 'text-green-600' : 'text-red-600'}`}>
                          {raceFeedback ? 'HEBAT! Jawaban Anda Benar! 🎉' : 'KURANG TEPAT! Pelajari lagi ya! 😅'}
                        </p>
                      )}

                      <p className="mt-8 text-[10px] text-slate-400 font-bold uppercase tracking-widest bg-slate-50 py-3 rounded-2xl">
                        {activeTrap.type === 'obat' ? '🚀 Bonus: Maju 2 Langkah Jika Benar' : 
                         activeTrap.type === 'diagnosis' ? '⚠️ Penalti: Mundur 2 Langkah Jika Salah' : 
                         '❤️ Penalti: -1 Nyawa Jika Salah / Waktu Habis'}
                      </p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Game Over Modal Overlay */}
              <AnimatePresence>
                {raceGameOver && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-red-900/90 backdrop-blur-xl"
                  >
                    <motion.div 
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-center text-white"
                    >
                      <X className="w-32 h-32 text-white mx-auto mb-8 animate-pulse" />
                      <h2 className="text-6xl font-black mb-4 tracking-tighter">GAME OVER</h2>
                      <p className="text-xl text-red-200 mb-12">Waduh! Sepertinya kamu butuh belajar lagi. Jangan menyerah!</p>
                      <button 
                        onClick={resetRace}
                        className="bg-white text-red-600 px-12 py-5 rounded-3xl font-black text-xl hover:bg-red-50 shadow-2xl transition-all active:scale-95"
                      >
                        COBA LAGI
                      </button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
              <AnimatePresence>
                {raceFinished && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-blue-900/90 backdrop-blur-xl"
                  >
                    <motion.div 
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-center text-white"
                    >
                      <Trophy className="w-32 h-32 text-yellow-400 mx-auto mb-8 animate-bounce" />
                      <h2 className="text-6xl font-black mb-4 tracking-tighter">FINISH!</h2>
                      <p className="text-xl text-blue-200 mb-12">Selamat! Kamu berhasil menyembuhkan pasien dan mencapai garis finish!</p>
                      <button 
                        onClick={resetRace}
                        className="bg-yellow-500 text-slate-900 px-12 py-5 rounded-3xl font-black text-xl hover:bg-yellow-400 shadow-2xl transition-all active:scale-95"
                      >
                        MAIN LAGI
                      </button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
};

const ArticlePage = () => {
  const { id } = useParams();
  
  const articles = {
    'prestasi-kewirausahaan': {
      title: "Mengukir Prestasi Bersama Siswa Farmasi",
      img: "https://lh3.googleusercontent.com/d/1yr5AfGrfIflr10M1tIFMfcHT5PVjUUNR=s0",
      isPortrait: false,
      content: (
        <>
          <p className="font-bold text-blue-600">Hai Pharmania!</p>
          <p>
            SMK Farmasi Surabaya kembali mengukir prestasi membanggakan melalui siswanya di bidang kewirausahaan. Tiga siswa, yaitu Vania Silvia Sella, Riana, dan Cumai dari kelas 11 berhasil meraih penghargaan The Most Transformative Support dan The Best Entrepreneur Award dalam kompetisi yang diselenggarakan oleh Madani Entrepreneur Academy.
          </p>
          <p>
            Prestasi ini diraih berkat kerja sama tim yang baik dengan pembagian peran yang jelas. Fania, yang berperan sebagai Head Strategy, bertugas menyusun strategi pengembangan usaha. Sementara, Riana berperan dalam menganalisis data UMKM. Di sisi lain, Cumai sebagai Artist bertanggung jawab dalam desain visual, seperti pembuatan banner dan konten promosi agar tampilan usaha lebih menarik.
          </p>
          <p>
            “Jadi di tim kami itu ada yang jadi strategist, analis, dan artist. Masing-masing punya tanggung jawab sendiri,” ungkap Vania.
          </p>
          <p>
            Dalam kompetisi ini, mereka membantu mengembangkan UMKM bernama Honey Juice yang menjual produk seperti jus, salad buah, dan sop buah di Surabaya Utara. Selama proses pengembangan UMKM, Perbedaan sudut pandang menjadi salah satu hambatan utama, namun dengan komunikasi yang baik dan penyampaian strategi yang jelas, mereka berhasil membangun kepercayaan dan menjalankan program pengembangan UMKM tersebut.
          </p>
          <p>
            “Kesulitannya itu lebih ke meyakinkan pemilik usaha, karena kadang pemikirannya berbeda dengan kita, tapi kalau cara komunikasi kita enak dan kita bisa menjelaskan hasilnya, biasanya mereka mulai percaya” ungkap Riana & Cumai
          </p>
          <p>
            Selain itu, tantangan lain yang dihadapi adalah manajemen waktu. Mereka harus membagi waktu antara kegiatan sekolah dan kompetisi yang berlangsung selama kurang lebih tiga bulan. Oleh karena itu, dengan mengatur jadwal secara disiplin dan membuat checklist mereka mampu menyelesaikan semua tugas dengan baik tanpa ada permasalahan sedikitpun.
          </p>
          <p>
            Pengalaman paling berkesan bagi mereka adalah saat mengikuti final di Jakarta, di mana seluruh kebutuhan seperti transportasi dan akomodasi ditanggung oleh pihak penyelenggara. Selain itu, kesempatan untuk belajar langsung, bertemu peserta lain, dan mendapatkan pengalaman baru menjadi momen yang berharga.
          </p>
        </>
      )
    },
    'prestasi-pesisir': {
      title: "Dari Limbah Pesisir Sampai Jadi Juara",
      img: "https://lh3.googleusercontent.com/d/1ShSWn6Rx-Yz58QgrP_ib2_oXfzEBbNU5=s0",
      isPortrait: true,
      content: (
        <>
          <p className="font-bold text-blue-600">Hai Pharmania!</p>
          <p>
            Prestasi membanggakan kembali ditorehkan oleh siswa sekolah melalui ajang perlombaan tingkat nasional. Tim yang terdiri dari Safira Uliabriyadi, Siti Aiza, dan Suryawati Somrok dari kelas 12 jurusan farmasi berhasil menunjukkan kemampuan terbaik mereka dalam berbagai kompetisi ilmiah yang ada
          </p>
          <p>
            Mereka mengikuti sejumlah lomba bergengsi seperti Biocompact Season 16 dari Jurusan Biologi UNESA, NIPRO dari ITS, serta Olimpiade Farmasi dari UNESA. Dari berbagai kompetisi tersebut, mereka berhasil meraih Juara 1 tingkat nasional dalam Biocompact Season 16 yang diselenggarakan oleh Jurusan Biologi Universitas Negeri Surabaya. Perjalanan mereka dalam mengembangkan inovasi ini berlangsung selama kurang lebih tiga bulan, dimulai dari Agustus hingga November 2025.
          </p>
          <p>
            Motivasi mereka berangkat dari keinginan untuk terus berkembang dan mencari pengalaman baru seperti yang di ungkapkan Safira “Saya ingin mengumpulkan banyak pengalaman. Dari ikut lomba itu saya dapat banyak ilmu, ketemu orang lain, dan lain sebagainya.”
          </p>
          <p>
            Selain itu, kepedulian terhadap lingkungan menjadi alasan utama mereka mengangkat inovasi ini. Melihat banyaknya limbah cangkang kerang bambu yang menumpuk di wilayah pesisir, mereka terdorong untuk mengolah menjadi sesuatu yang bermanfaat. 
          </p>
          <p>
            “Kami lihat banyak cangkang kerang bambu yang menumpuk di daerah pesisir. Dari situ kami berpikir limbah ini bisa diolah menjadi bioplastik untuk mengurangi plastik konvensional.” Ungkap Siti
          </p>
          <p>
            Proses yang mereka lalui tidak singkat. Mereka memulai dari pengumpulan ide, riset bahan, penyusunan karya ilmiah, hingga melakukan berbagai percobaan untuk menemukan formula bioplastik yang tepat. “Persiapannya cukup panjang, mulai dari pengumpulan ide, mencari bahan, menyusun paper, hingga melakukan percobaan.” ungkap suryawati
          </p>
          <p>
            Keberhasilan ini menjadi bukti bahwa inovasi yang berangkat dari permasalahan sederhana di sekitar dapat membawa prestasi besar. Semangat mereka diharapkan dapat menginspirasi seluruh Pharmania untuk terus berinovasi, peduli terhadap lingkungan, dan berani mencoba hal baru.
          </p>
          <p className="text-blue-600 font-bold italic">
            (Vel/Mar)
          </p>
        </>
      )
    },
    'program-highlight': {
      title: "Ujian LSP, Tes Akhir yang Bawa Kamu Lebih Dekat ke Dunia Kefarmasian",
      img: "https://lh3.googleusercontent.com/d/1Z1Ti7e_yeO071AAwZXPm9XkO8qAD13Jl=s0",
      isPortrait: false,
      content: (
        <>
          <p className="font-bold text-blue-600">Hai Pharmania!</p>
          <p>
            Apa yang kamu bayangkan saat mendengar Ujian LSP?<br />
            Takut? Bingung? Atau Pasrah?<br />
            Tenang, artikel kali ini bakalan bahas tuntas ujian tersebut!
          </p>
          <p>
            Uji Lembaga Sertifikasi Profesi atau LSP merupakan salah satu syarat wajib yang harus ditempuh siswa farmasi. Tujuannya untuk mendapatkan sertifikat kompetensi dari BNSP (Badan Nasional Sertifikasi Profesi) sebagai bekal siap kerja. SMK Farmasi melaksanakannya pada 9-13 Maret 2026 yang terdiri dari 2 sesi setiap harinya. Proses ujian didukung dengan 7 asesor dari perwakilan instansi eksternal sekolah.
          </p>
          <p>
            Tari, selaku ketua ujian LSP menjelaskan, bahwa terdapat dua skema sertifikasi yang harus dikerjakan oleh siswa. Skema tersebut adalah Akupasi (asisten tenaga kefarmasian) untuk di apotek dan rumah sakit. Masing-masing dari skema memiliki jenis pekerjaan berbeda, seperti administrasi hingga meracik obat atau resep.
          </p>
          <p>
            Dinamika ujian LSP sangat dirasakan oleh para siswa. Salah satunya, Sania siswi kelas 12 menceritakan ketegangan saat mengikuti LSP. “Rasanya sangat berbeda saat latihan, tegang, takut, deg-deg-an, campur aduk” ujarnya. Selain itu, banyak siswa mengaku kesulitan dengan pertanyaan mendalam dari asesor. “Apalagi uji KIA (Komunikasi, informasi, edukasi) tentang edukasi pasien” tutur Nita siswi kelas 12.
          </p>
          <p>
            Menghadapi tantangan ini, SMK Farmasi memberikan pembekalan yang konsisten dan bertahap. “Menghadapi LSP tentu kami berikan materi, latihan, dan praktik sejak awal kelas 12” ungkap Tari. Setiap minggunya siswa diwajibkan mengikuti latihan praktek selama 4 jam. Latihan tersebut juga sebagai bentuk pembekalan terhadap siswa sebelum memasuki masa magang.
          </p>
          <p>
            Tari mengungkapkan bahwa melalui Uji LSP ini siswa juga harus bertanggungjawab. “Terus belajar, karena dunia pendidikan dan pekerjaan berbeda” tutupnya.
          </p>
          <p className="text-blue-600 font-bold italic">
            Jadi, sudah siap hadapi ujian LSP ini, Pharmania? (MAR/VEL)
          </p>
        </>
      )
    },
    'belajar-anti-stress': {
      title: "3 Tipe Belajar Anti Stress Ala Gen-Z",
      img: "https://lh3.googleusercontent.com/d/1eWGcuX0cdTr8Jg4YgeNSBDR5JBq5Y1kx=s0",
      isInfografis: true,
      content: (
        <div className="flex justify-center">
          <img src="https://lh3.googleusercontent.com/d/1eWGcuX0cdTr8Jg4YgeNSBDR5JBq5Y1kx=s0" alt="3 Tipe Belajar Anti Stress Ala Gen-Z" className="w-full max-w-[1030px] rounded-3xl shadow-xl" referrerPolicy="no-referrer" />
        </div>
      )
    }
  };

  const article = articles[id as keyof typeof articles];

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Artikel tidak ditemukan</h2>
          <Link to="/" className="text-blue-600 font-bold">Kembali ke Beranda</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-blue-600 font-bold mb-8 hover:gap-3 transition-all">
          <ChevronRight className="w-5 h-5 rotate-180" /> Kembali ke Beranda
        </Link>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <h1 className="text-4xl lg:text-6xl font-headline font-extrabold text-slate-900 leading-tight">
            {article.title}
          </h1>
          {!(article as any).isInfografis && (
            <div className="flex items-center gap-4 text-slate-500">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" /> Oleh: Tim Jurnalistik SMK
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" /> 12 April 2024
              </div>
            </div>
          )}
          {!(article as any).isInfografis && (
            <img 
              src={article.img} 
              className={`${(article as any).isPortrait ? 'max-w-md mx-auto aspect-[3/4]' : 'w-full aspect-video'} object-cover rounded-[2.5rem] shadow-2xl`} 
              alt="Prestasi Siswa" 
              referrerPolicy="no-referrer"
            />
          )}
          <div className="prose prose-lg max-w-none text-slate-600 leading-relaxed space-y-6">
            {article.content}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const LandingPage = () => {
  return (
    <>
      <Home />
      <About />
      <FarmaChamp />
      <FarmaProgram />
      <FarmaClass />
      <FunLab />
    </>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/article/:id" element={<ArticlePage />} />
        </Routes>
        <footer className="bg-slate-900 text-white py-12 text-center">
          <div className="flex flex-col items-center gap-4 mb-6">
            <img 
              src="https://lh3.googleusercontent.com/d/1kg4ilGwNP1CYB5Ub81tU4cfv6crocH1L" 
              alt="Logo SMK Farmasi Surabaya" 
              className="h-16 w-auto object-contain brightness-0 invert"
              referrerPolicy="no-referrer"
            />
            <p className="text-xl font-bold">SMK Farmasi Surabaya</p>
          </div>
          <p className="text-slate-400">© 2024 SMK Farmasi Surabaya. All rights reserved.</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}
