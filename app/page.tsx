'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  CheckCircle2, 
  MapPin, 
  Home, 
  Waves, 
  Calendar, 
  ChevronRight, 
  Download, 
  ArrowRight,
  Menu,
  X,
  Instagram,
  Facebook,
  Maximize,
  ArrowRightCircle,
  Phone,
  Clock,
  ExternalLink
} from 'lucide-react';
import Image from 'next/image';

// --- Components ---

const AnimatedCounter = ({ value, duration = 2 }: { value: number, duration?: number }) => {
  const [count, setCount] = React.useState(0);
  const nodeRef = React.useRef(null);
  const [isInView, setIsInView] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (nodeRef.current) {
      observer.observe(nodeRef.current);
    }

    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const totalFrames = duration * 60;
    const increment = end / totalFrames;

    let frame = 0;
    const counter = setInterval(() => {
      frame++;
      start += increment;
      if (frame >= totalFrames) {
        setCount(end);
        clearInterval(counter);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);

    return () => clearInterval(counter);
  }, [isInView, value, duration]);

  return <span ref={nodeRef}>{count}</span>;
};

const WhatsAppButton = () => (
  <motion.a
    href="https://wa.me/5491100000000" // Placeholder
    target="_blank"
    rel="noopener noreferrer"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    whileHover={{ scale: 1.1 }}
    className="fixed bottom-8 right-8 z-[60] bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:bg-[#128C7E] transition-colors"
  >
    <Phone size={28} />
  </motion.a>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 100], [0, 1]);
  const bgColor = useTransform(scrollY, [0, 100], ['rgba(26, 47, 35, 0)', 'rgba(26, 47, 35, 0.95)']);

  const navLinks = [
    { name: 'Proyecto', href: '#proyecto' },
    { name: 'Módulos', href: '#modulos' },
    { name: 'Ubicación', href: '#ubicacion' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <motion.nav 
      style={{ backgroundColor: bgColor }}
      className="fixed top-0 w-full z-50 transition-all duration-300 border-b border-white/5 backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative w-12 h-12">
            <Image 
              src="/imgi_54_blanco_fondotransparente-1.png" 
              alt="Logo Península Manzano" 
              fill 
              className="object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="text-white font-serif text-2xl tracking-tighter uppercase font-bold hidden sm:block">
            Península<span className="text-stone-400">Manzano</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-white/80 hover:text-white text-sm uppercase tracking-widest font-medium transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contacto" 
            className="px-6 py-2.5 bg-white text-evergreen rounded-full text-xs font-bold uppercase tracking-widest hover:bg-stone-100 transition-colors"
          >
            Contactanos
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-evergreen px-6 py-10 flex flex-col gap-6"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-white text-lg font-serif"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contacto" 
            onClick={() => setIsOpen(false)}
            className="w-full py-4 bg-white text-evergreen rounded-lg text-center font-bold uppercase tracking-widest"
          >
            Consultar Disponibilidad
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image 
          src="/imgi_71_Hero-Vista-scaled.jpg"
          alt="Vista del Lago Nahuel Huapi"
          fill
          className="object-cover"
          priority
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 flex flex-col items-center text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="max-w-4xl flex flex-col items-center"
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-px bg-white/40"></span>
            <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] uppercase tracking-[0.3em] rounded-full font-bold">
              Villa La Angostura
            </span>
            <span className="w-8 h-px bg-white/40"></span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-8xl text-white font-serif leading-[1.1] md:leading-[0.9] mb-8 tracking-tighter">
            Península Manzano, <br />
            <span className="italic font-light text-white">Tu lugar en el mundo</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-white font-sans font-light leading-relaxed mb-12 max-w-3xl opacity-90">
            Descubrí la combinación de la calidez patagónica con el mayor lujo y comodidad que puedas encontrar. Un desarrollo exclusivo de solo 24 unidades frente al Nahuel Huapi.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center w-full">
            <a 
              href="#modulos" 
              className="px-10 py-5 bg-white text-evergreen rounded-full font-bold uppercase tracking-widest text-sm hover:translate-y-[-2px] transition-all flex items-center justify-center gap-3 shadow-xl shadow-black/20"
            >
              Consultá Ahora <ArrowRight size={18} />
            </a>
            <a 
              href="#contacto" 
              className="px-10 py-5 bg-transparent border border-white/30 text-white rounded-full font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-all flex items-center justify-center gap-3"
            >
              Descargar Brochure <Download size={18} />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1 h-3 bg-white/60 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

const Features = () => {
  const items = [
    { title: 'Vistas Panorámicas', desc: 'Ventanas de piso a techo con vistas directas al Lago Nahuel Huapi.', icon: <Waves className="text-white" /> },
    { title: 'Amenities de Clase Mundial', desc: 'Piscina in/out, solárium, gimnasio y spa privado con acabados de lujo.', icon: <CheckCircle2 className="text-white" /> },
    { title: 'Privacidad Absoluta', desc: 'Ubicación privilegiada en Bahía Manzano, rodeada de bosques milenarios.', icon: <Home className="text-white" /> },
    { title: 'Calidad Constructiva', desc: 'Arquitectura patagónica moderna utilizando los mejores materiales de la región.', icon: <Maximize className="text-white" /> },
  ];

  return (
    <section id="proyecto" className="py-24 bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] relative rounded-2xl overflow-hidden shadow-2xl">
              <Image 
                src="/imgi_42_Vista-Bahia-Manzano-2048x1351.jpg"
                alt="Arquitectura Península Manzano"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-evergreen rounded-2xl p-8 flex flex-col justify-end text-white hidden md:flex shadow-2xl border border-white/10 overflow-hidden">
               <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.1 }}
                className="absolute -top-10 -left-10"
               >
                 <Maximize size={200} />
               </motion.div>
              <span className="relative z-10 text-6xl font-serif mb-2 tracking-tighter">
                <AnimatedCounter value={24} />
              </span>
              <p className="relative z-10 text-xs uppercase tracking-[0.2em] font-bold opacity-60">Unidades Exclusivas</p>
            </div>
          </motion.div>

          <div className="flex flex-col gap-12">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400 mb-4 block italic">El Estándar Península</span>
              <h2 className="text-4xl md:text-5xl font-serif text-evergreen leading-tight mb-6">
                Redefiniendo el Lujo en Villa La Angostura
              </h2>
              <p className="text-stone-600 leading-relaxed max-w-lg mb-10">
                Península Manzano no es solo un desarrollo, es una declaración de principios. Diseñado para integrarse armónicamente con el paisaje, cada espacio ha sido concebido para maximizar la conexión con el entorno natural.
              </p>
            </div>

            <div className="grid gap-8">
              {items.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-6 group"
                >
                  <div className="w-14 h-14 bg-evergreen flex items-center justify-center rounded-xl shrink-0 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-evergreen mb-1">{item.title}</h3>
                    <p className="text-sm text-stone-500 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Modules = () => {
  return (
    <section id="modulos" className="py-32 bg-stone-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif text-evergreen mb-6">Dos Caminos a la Exclusividad</h2>
          <p className="text-stone-500 max-w-2xl mx-auto italic">
            Seleccione el módulo que mejor se adapte a su estrategia de inversión: entrega inmediata o diversificación a plazo.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Modulo I */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-white rounded-[2rem] overflow-hidden shadow-lg border border-stone-200"
          >
            <div className="h-64 relative">
              <Image 
                src="/imgi_46_Modulo-I-1-2048x1267.jpg"
                alt="Modulo I - Interior"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute top-6 left-6 px-4 py-2 bg-evergreen text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                Módulo I
              </div>
            </div>
            <div className="p-10">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-serif text-evergreen mb-1">Las Residencias</h3>
                  <p className="text-xs uppercase tracking-widest font-bold text-amber-600">Entrega Inmediata</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-stone-400 block uppercase tracking-tighter">Desde</span>
                  <span className="text-xl font-bold text-evergreen">160m²</span>
                </div>
              </div>
              
              <ul className="space-y-4 mb-10">
                {[
                  '8 Residencias premium terminadas',
                  'Hasta 200m² con 2 a 3 dormitorios',
                  'Playroom / Estudio versátil',
                  'Cocheras cubiertas dobles',
                  'Sistemas de climatización inteligente'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-stone-600">
                    <CheckCircle2 size={16} className="text-evergreen" /> {item}
                  </li>
                ))}
              </ul>

              <a 
                href="#contacto"
                className="w-full py-4 bg-evergreen text-white rounded-xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-stone-800 transition-colors"
              >
                Solicitar Lista de Precios <ChevronRight size={16} />
              </a>
            </div>
          </motion.div>

          {/* Modulo II */}
          <motion.div 
             whileHover={{ y: -10 }}
            className="bg-evergreen rounded-[2rem] overflow-hidden shadow-2xl"
          >
            <div className="h-64 relative">
              <Image 
                src="/imgi_92_Living-con-Vista-1-qa8ns6mw2q5xn3ohai95fzjkwc5yi7zbf06barxiuw.jpg"
                alt="Modulo II - Interior"
                fill
                className="object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-evergreen/40" />
              <div className="absolute top-6 left-6 px-4 py-2 bg-white text-evergreen text-[10px] font-bold uppercase tracking-widest rounded-full">
                Módulo II
              </div>
            </div>
            <div className="p-10">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-serif text-white mb-1">Los Apartamentos</h3>
                  <p className="text-xs uppercase tracking-widest font-bold text-amber-400">Entrega Final de Obra</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-white/40 block uppercase tracking-tighter">Financiación</span>
                  <span className="text-xl font-bold text-white tracking-widest">Cuotas</span>
                </div>
              </div>
              
              <ul className="space-y-4 mb-10">
                {[
                  '16 Departamentos de 45m² a 80m²',
                  'Unidades de 2 y 3 ambientes',
                  'Amplios balcones con vista al lago',
                  'Financiación pesificada a medida',
                  'Cocheras propias por unidad'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-white/70">
                    <CheckCircle2 size={16} className="text-white/40" /> {item}
                  </li>
                ))}
              </ul>

              <a 
                href="#contacto"
                className="w-full py-4 bg-white text-evergreen rounded-xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-stone-100 transition-colors"
              >
                Ver Plazos y Financiación <ChevronRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  return (
    <section id="contacto" className="py-24 bg-stone-50 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-12 lg:p-20 bg-evergreen text-white relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <ArrowRightCircle size={300} strokeWidth={0.5} />
            </div>
            <div className="relative z-10">
              <span className="text-amber-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">Contacto Preferencial</span>
              <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-8">Comience su Inversión hoy</h2>
              <p className="text-white/60 mb-12 text-sm max-w-md leading-relaxed">
                Complete el formulario y un asesor de inversiones senior se pondrá en contacto para brindarle información personalizada sobre unidades disponibles y formas de pago.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center">
                    <MapPin size={18} className="text-white/60" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Ubicación</p>
                    <p className="text-sm">Península de Puerto Manzano, Villa La Angostura</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center">
                    <Calendar size={18} className="text-white/60" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Atención</p>
                    <p className="text-sm">Agende una visita presencial o virtual</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 p-12 lg:p-20">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Nombre Completo</label>
                  <input 
                    type="text" 
                    placeholder="Ej. Juan Pérez"
                    className="w-full bg-stone-100 border-none rounded-xl px-5 py-4 text-sm focus:ring-2 focus:ring-evergreen transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Teléfono / WhatsApp</label>
                  <input 
                    type="tel" 
                    placeholder="+54 9..."
                    className="w-full bg-stone-100 border-none rounded-xl px-5 py-4 text-sm focus:ring-2 focus:ring-evergreen transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Correo Electrónico</label>
                <input 
                  type="email" 
                  placeholder="email@ejemplo.com"
                  className="w-full bg-stone-100 border-none rounded-xl px-5 py-4 text-sm focus:ring-2 focus:ring-evergreen transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-stone-400">¿Qué tipo de unidad le interesa?</label>
                <select className="w-full bg-stone-100 border-none rounded-xl px-5 py-4 text-sm focus:ring-2 focus:ring-evergreen transition-all appearance-none cursor-pointer">
                  <option>Residencias (Módulo I - Entrega Inmediata)</option>
                  <option>Departamentos (Módulo II - Inversión)</option>
                  <option>Ambos</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Mensaje Adicional (Opcional)</label>
                <textarea 
                  rows={4}
                  placeholder="Cuéntenos sus requerimientos..."
                  className="w-full bg-stone-100 border-none rounded-xl px-5 py-4 text-sm focus:ring-2 focus:ring-evergreen transition-all resize-none"
                />
              </div>
              
              <button 
                type="submit"
                className="w-full py-5 bg-evergreen text-white rounded-xl font-bold uppercase tracking-[0.2em] text-sm hover:shadow-xl hover:translate-y-[-2px] transition-all"
              >
                CONSULTÁ AHORA
              </button>
              
              <p className="text-[10px] text-stone-400 text-center uppercase tracking-widest">
                Protección de datos garantizada. No enviamos spam.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-evergreen py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-16">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16">
              <Image 
                src="/imgi_54_blanco_fondotransparente-1.png" 
                alt="Logo Península Manzano" 
                fill 
                className="object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="text-white font-serif text-3xl tracking-tighter uppercase font-bold">
              Península<span className="text-stone-400">Manzano</span>
            </div>
          </div>
          
          <div className="flex gap-8">
            <a href="#" className="text-white/60 hover:text-white transition-colors">
              <Instagram size={24} />
            </a>
            <a href="#" className="text-white/60 hover:text-white transition-colors">
              <Facebook size={24} />
            </a>
          </div>
        </div>
        
        <div className="grid md:grid-cols-4 gap-12 border-t border-white/5 pt-12">
          <div className="col-span-2">
            <h4 className="text-white text-xs font-bold uppercase tracking-[.3em] mb-6 underline decoration-amber-500/50 underline-offset-8">Sobre el Proyecto</h4>
            <p className="text-white/40 text-sm leading-relaxed max-w-sm">
              Un desarrollo inmobiliario de alta gama que combina la calidez patagónica con el mayor nivel de lujo y comodidad, ubicado en la prestigiosa Península de Puerto Manzano.
            </p>
          </div>
          <div>
             <h4 className="text-white text-xs font-bold uppercase tracking-[.3em] mb-6">Navegación</h4>
             <ul className="space-y-3 text-sm text-white/50">
               <li><a href="#proyecto" className="hover:text-white">El Proyecto</a></li>
               <li><a href="#modulos" className="hover:text-white">Unidades</a></li>
               <li><a href="#ubicacion" className="hover:text-white">Ubicación</a></li>
               <li><a href="#contacto" className="hover:text-white">Inversión</a></li>
             </ul>
          </div>
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-[.3em] mb-6">Legal</h4>
            <p className="text-[10px] text-white/30 uppercase tracking-widest leading-loose">
              Copyright © {new Date().getFullYear()} Peninsula Manzano | Diseñado por Danila Digital
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

const Gallery = () => {
  const [width, setWidth] = React.useState(0);
  const carousel = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (carousel.current) {
      setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
    }
  }, []);

  const images = [
    { src: "/imgi_92_Living-con-Vista-1-qa8ns6mw2q5xn3ohai95fzjkwc5yi7zbf06barxiuw.jpg", title: "Conexión Natural", alt: "Living con Vista" },
    { src: "/imgi_93_Oficina-1-scaled-qwz961vb0rd7g2c2vg3c03t3mlm1c6z5zx53cg35x4.jpg", title: "Diseño Funcional", alt: "Comedor y Espacios" },
    { src: "/imgi_94_12-qwz897ec76ehqm1oo8ynve78bviacyku5cg9mcsfco.jpg", title: "Refugio Privado", alt: "Detalles de Baño" },
    { src: "/imgi_95_10-qwz8apwz7kh4fzuhtwj0w0fys81krel9ouafgejlbs.jpg", title: "Materiales Nobles", alt: "Acabados de Lujo" },
    { src: "/imgi_46_Modulo-I-1-2048x1267.jpg", title: "Esencia Patagónica", alt: "Arquitectura Exterior" },
    { src: "/imgi_88_WhatsApp-Image-2023-08-15-at-11.15.50-1.jpg", title: "Amaneceres Únicos", alt: "Vistas al Alba" },
    { src: "/imgi_42_Vista-Bahia-Manzano-2048x1351.jpg", title: "Vista Panorámica", alt: "Bahía Manzano" },
  ];

  return (
    <section id="galeria" className="py-24 bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="max-w-xl">
            <span className="text-amber-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block underline decoration-amber-500/30 underline-offset-8">Inmersión Visual</span>
            <h2 className="text-3xl md:text-5xl font-serif text-evergreen leading-tight">Cada rincón, una <br />obra de arte natural.</h2>
          </div>
          <div className="flex gap-4">
            <p className="text-stone-500 text-sm max-w-xs italic leading-relaxed md:text-right">
              Deslice para explorar los interiores diseñados para maximizar la luz y las vistas exclusivas.
            </p>
          </div>
        </div>
      </div>
      
      <div className="px-6 md:px-0">
        <motion.div 
          ref={carousel} 
          className="cursor-grab active:cursor-grabbing overflow-hidden"
          whileTap={{ cursor: "grabbing" }}
        >
          <motion.div 
            drag="x" 
            dragConstraints={{ right: 0, left: -width }}
            className="flex gap-6 md:gap-8 px-0 md:px-12 lg:px-[calc((100vw-1280px)/2)]"
          >
            {images.map((img, i) => (
              <motion.div 
                key={i}
                className="min-w-[85vw] md:min-w-[600px] lg:min-w-[800px] h-[500px] md:h-[600px] relative rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-2xl flex-shrink-0 group"
              >
                <Image 
                  src={img.src} 
                  alt={img.alt} 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-110" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute inset-x-0 bottom-0 p-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white/60 text-xs uppercase tracking-[0.3em] mb-2">{img.alt}</p>
                  <p className="text-white text-2xl md:text-4xl font-serif">{img.title}</p>
                  <div className="w-16 h-px bg-amber-400 mt-6 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 flex items-center gap-4">
        <div className="h-0.5 flex-1 bg-stone-200 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-evergreen w-1/3"
            animate={{ x: "0%" }} // Simple indicator for now
          />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Deslizar para ver más</span>
      </div>
    </section>
  );
};

const Location = () => {
  return (
    <section id="ubicacion" className="py-32 bg-evergreen overflow-hidden relative">
      <div className="absolute top-0 right-0 p-20 opacity-5">
        <MapPin size={400} />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-amber-400 text-[10px] font-bold uppercase tracking-[.3em] mb-6 block">Ubicación Estratégica</span>
            <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight mb-8">
              En el corazón de la <br />
              <span className="italic">Península Puerto Manzano</span>
            </h2>
            <p className="text-white/60 leading-relaxed mb-10 text-lg">
              Caracterizado por su exclusiva ubicación, en el medio de la Península de Puerto Manzano y con su increíble vista al Lago Nahuel Huapi, este es el lugar ideal para que vengas a disfrutar de Villa La Angostura.
            </p>
            
            <div className="flex flex-col gap-6">
              {[
                { label: 'Centro de Villa La Angostura', time: '10 min' },
                { label: 'Cerro Bayo (Ski Resort)', time: '15 min' },
                { label: 'Camino de los Siete Lagos', time: '5 min' },
              ].map((loc, i) => (
                <div key={i} className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-white/80 font-medium">{loc.label}</span>
                  <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-widest">
                    <Clock size={14} /> {loc.time}
                  </div>
                </div>
              ))}
            </div>
            
            <motion.a 
              href="https://maps.google.com" // Placeholder
              target="_blank"
              whileHover={{ x: 10 }}
              className="inline-flex items-center gap-3 text-white font-bold uppercase tracking-widest text-xs mt-12 group"
            >
              Ver en Google Maps <ExternalLink size={16} className="text-amber-400" />
            </motion.a>
          </div>
          
          <div className="relative">
            <div className="aspect-square relative rounded-[1.5rem] md:rounded-[3rem] overflow-hidden shadow-3xl md:rotate-3">
              <Image 
                src="/imgi_41_Vista-Bahia-Manzano-1536x1013.jpg"
                alt="Vista Aérea Bahía Manzano"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-evergreen/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 p-6 md:p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl">
                <p className="text-white text-xs md:text-sm font-medium leading-relaxed italic">
                  &quot;La ubicación más privada de la zona, protegiendo la serenidad y la vista perpetua al lago.&quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FullWidthImage = () => {
  return (
    <section className="w-full h-[40vh] md:h-[80vh] relative overflow-hidden">
      <Image 
        src="/imgi_74_Hero-Vista-scaled.jpg"
        alt="Panorámica Península Manzano"
        fill
        className="object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/10" />
    </section>
  );
};

const WhatsAppBanner = () => {
  return (
    <section className="py-20 bg-stone-100">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-[3rem] p-10 md:p-20 text-center shadow-xl border border-stone-200 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-10 opacity-5 -rotate-12">
            <Phone size={200} />
          </div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-amber-600 text-[10px] font-bold uppercase tracking-[0.3em] mb-6 block">Atención Inmediata</span>
            <h2 className="text-4xl md:text-5xl font-serif text-evergreen mb-8">¿Desea recibir asesoramiento personalizado por WhatsApp?</h2>
            <p className="text-stone-500 mb-10 leading-relaxed italic">
              Nuestros asesores están en línea para enviarle disponibilidad actualizada, fotos exclusivas y detalles de financiación en el acto.
            </p>
            
            <a 
              href="https://wa.me/5491100000000" // Placeholder
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 bg-[#25D366] text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-[#128C7E] transition-all hover:scale-105 shadow-lg"
            >
              <Phone size={20} /> Chatear con un Asesor
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <WhatsAppButton />
      <Features />
      
      {/* Mid-content scroller or statement */}
      <section className="py-32 bg-evergreen text-white text-center px-6 overflow-hidden relative">
        <div className="absolute inset-0 z-0 opacity-10">
          <Image 
            src="/imgi_31_Aerea-Frente-1-1536x1181.jpg" 
            alt="Fondo" 
            fill 
            className="object-cover grayscale" 
          />
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto relative z-10"
        >
          <blockquote className="text-3xl md:text-5xl font-serif leading-[1.3] mb-10 italic">
            &ldquo;No solo estamos construyendo residencias, estamos creando una herencia familiar en el paisaje más espectacular del sur argentino.&rdquo;
          </blockquote>
          <div className="w-16 h-px bg-amber-400 mx-auto"></div>
        </motion.div>
      </section>

      <Modules />
      <FullWidthImage />
      <Location />
      <Gallery />
      <WhatsAppBanner />

      {/* Trust Quote / Stats Section */}
      <section id="avances" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1">
             <span className="text-amber-600 text-[10px] font-bold uppercase tracking-[.3em] mb-4 block underline underline-offset-4">El Complejo y sus Avances</span>
             <h2 className="text-4xl font-serif text-evergreen mb-6">Invertí en el Paraíso Patagónico con Seguridad</h2>
             <p className="text-stone-600 leading-relaxed mb-8">
               Con más del <span className="font-bold text-evergreen underline decoration-amber-500 underline-offset-4"><AnimatedCounter value={70} />%</span> de las obras finalizadas y unidades del Módulo I listas para escriturar, Península Manzano ofrece el respaldo que el inversor de alta gama requiere.
             </p>
             <div className="flex gap-10">
                <div>
                   <p className="text-xs uppercase font-bold text-stone-400 tracking-widest mb-1">Unidades</p>
                   <p className="text-3xl font-serif text-evergreen">24</p>
                </div>
                <div className="w-px h-12 bg-stone-200"></div>
                <div>
                   <p className="text-xs uppercase font-bold text-stone-400 tracking-widest mb-1">Avance</p>
                   <p className="text-3xl font-serif text-evergreen">Entrega Inmediata</p>
                </div>
             </div>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4">
             <div className="aspect-square relative rounded-2xl overflow-hidden shadow-xl">
                <Image src="/imgi_32_Aerea-Frente-1-2048x1575.jpg" alt="Avance 1" fill className="object-cover" referrerPolicy="no-referrer" />
             </div>
             <div className="aspect-square relative rounded-2xl overflow-hidden shadow-xl translate-y-8">
                <Image src="/imgi_76_Vista-Puerto-Manzano-scaled-e1690154926312.jpg" alt="Avance 2" fill className="object-cover" referrerPolicy="no-referrer" />
             </div>
          </div>
        </div>
      </section>

      <ContactForm />
      <Footer />
    </main>
  );
}
