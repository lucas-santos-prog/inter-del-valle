import { Mail, MapPin } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import Link from "next/link";

export default function PublicFooter() {
  return (
    <footer className="bg-secondary border-t border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/inter-logo.png"
                alt="Inter del Valle"
                className="h-14 w-14 object-contain"
              />
              <div>
                <span className="font-heading text-xl font-bold text-white tracking-wider block">
                  INTER DEL VALLE
                </span>
                <span className="text-primary text-[10px] font-mono tracking-[0.3em] uppercase">
                  2026
                </span>
              </div>
            </div>
            <p className="text-gray-light/60 text-sm font-body leading-relaxed max-w-xs">
              Mais que futebol. Um projeto que une esporte e aprendizado de
              idiomas em um ambiente sem julgamentos.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading text-sm tracking-[0.3em] uppercase text-primary">
              Navegação
            </h4>
            <div className="space-y-2">
              {[
                { label: "Início", path: "/" },
                { label: "Sobre o Projeto", path: "/sobre" },
                { label: "Jogadores & Stats", path: "/jogadores" },
                { label: "Calendário", path: "/calendario" },
              ].map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className="block text-gray-light/50 hover:text-primary transition-colors text-sm font-body"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-heading text-sm tracking-[0.3em] uppercase text-primary">
              Contato
            </h4>
            <div className="space-y-3">
              <a
                href="mailto:contato@interdelvalle.com"
                className="flex items-center gap-3 text-gray-light/50 hover:text-primary transition-colors text-sm"
              >
                <Mail size={16} />
                contato@interdelvalle.com
              </a>
              <a
                href="https://instagram.com/interdelvalle"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-light/50 hover:text-primary transition-colors text-sm"
              >
                <FaInstagram size={16} />
                @interdelvalle
              </a>
              <div className="flex items-center gap-3 text-gray-light/50 text-sm">
                <MapPin size={16} />
                São Paulo, Brasil
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-light/30 text-xs font-mono">
            © 2026 INTER DEL VALLE. ALL RIGHTS RESERVED.
          </p>
          <p className="text-gray-light/30 text-xs font-mono">
            SPEAK. PLAY. REPEAT.
          </p>
        </div>
      </div>
    </footer>
  );
}
