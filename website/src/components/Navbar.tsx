import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X, CalendarCheck } from 'lucide-react';
import { business, navLinks, services } from '../data/site';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open ]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'border-b border-champagne/15 bg-obsidian/95 shadow-[0_10px_40px_rgba(0,0,0,0.45)] backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="container-lux flex h-[76px] items-center justify-between gap-4 lg:h-[88px]">
          <Link to="/" aria-label={`${business.name} — home`} className="shrink-0">
            <img
              src="/logos/logo-horizontal-dark.png"
              alt={business.name}
              className="h-12 w-auto mix-blend-screen lg:h-14"
              width={440}
              height={147}
            />
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) =>
              link.label === 'Services' ? (
                <div
                  key={link.label}
                  className="group relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      `relative flex items-center gap-1.5 py-2 text-[12px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                        isActive ? 'text-champagne' : 'text-ivory/85 hover:text-champagne'
                      }`
                    }
                  >
                    Services
                    <ChevronDown size={14} className={`transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} />
                  </NavLink>
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.25 }}
                        className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3"
                      >
                        <div className="overflow-hidden border border-champagne/20 bg-charcoal/95 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-md">
                          <div className="gold-rule" />
                          {services.map((s) => (
                            <Link
                              key={s.slug}
                              to={`/services/${s.slug}`}
                              className="group/item flex items-center gap-3 px-5 py-3 transition-colors duration-300 hover:bg-champagne/10"
                            >
                              <span className="font-display text-sm italic text-champagne/70">{s.index}</span>
                              <span className="text-[13px] uppercase tracking-[0.18em] text-ivory/85 transition-colors group-hover/item:text-champagne">
                                {s.title}
                              </span>
                            </Link>
                          ))}
                          <div className="gold-rule" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink
                  key={link.label}
                  to={link.href}
                  className={({ isActive }) =>
                    `relative py-2 text-[12px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                      isActive ? 'text-champagne' : 'text-ivory/85 hover:text-champagne'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      <span
                        className={`absolute -bottom-0.5 left-0 h-px bg-champagne transition-all duration-300 ${
                          isActive ? 'w-full' : 'w-0'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ),
            )}
          </nav>

          <div className="hidden lg:block">
            <Link
              to="/book"
              className="btn-gold !px-6 !py-3 text-[11px]"
            >
              <CalendarCheck size={15} />
              Book Appointment
            </Link>
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <Link to="/book" className="btn-gold !px-4 !py-2.5 !text-[10px]">
              <CalendarCheck size={14} />
              Book
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-champagne hover:text-champagne"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col bg-obsidian/95 pt-[76px] backdrop-blur-xl lg:hidden"
          >
            <div className="gold-rule mx-5" />
            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-8 py-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.4 }}
                >
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      `flex items-baseline gap-4 border-b border-ivory/10 py-4 ${
                        isActive ? 'text-champagne' : 'text-ivory'
                      }`
                    }
                  >
                    <span className="font-display text-sm italic text-champagne/60">0{i + 1}</span>
                    <span className="font-display text-3xl font-medium">{link.label}</span>
                  </NavLink>
                  {link.label === 'Services' && (
                    <div className="flex flex-wrap gap-2 pb-4 pt-3">
                      {services.map((s) => (
                        <Link
                          key={s.slug}
                          to={`/services/${s.slug}`}
                          className="border border-ivory/15 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-ivory/75"
                        >
                          {s.shortTitle}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </nav>
            <div className="p-5">
              <Link to="/book" className="btn-gold w-full">
                <CalendarCheck size={16} />
                Book Appointment
              </Link>
              <p className="mt-4 text-center text-[11px] uppercase tracking-[0.3em] text-ivory/40">{business.tagline}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
