import Link from "next/link";
import Image from "next/image";
import Container from "../ui/Container";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#041a29] text-slate-300 border-t border-slate-800/40">
      {/* Main Footer Content */}
      <div className="py-16 md:py-24">
        <Container className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3 text-white">
              <div className="relative flex items-center justify-center w-9 h-9">
                <Image
                  src="/logo-chromepark.png"
                  alt="Chromopark Logo"
                  width={36}
                  height={34}
                  className="object-contain"
                />
              </div>
              <span className="text-lg font-bold tracking-tight">
                CHROMOPARK
              </span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              A premier research organization built on 18+ years of excellence, dedicated to cutting-edge scientific research, academic project coaching, and advanced training in Life Sciences.
            </p>
            <div className="flex items-center gap-4 text-slate-400">
              <a href="#" className="hover:text-accent transition-colors duration-200" aria-label="LinkedIn">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-accent transition-colors duration-200" aria-label="Facebook">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1V12h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-accent transition-colors duration-200" aria-label="Twitter">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Programs Links */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-6">Programs</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/programs" className="text-slate-400 hover:text-white transition-colors duration-200">
                  Scientific Internship
                </Link>
              </li>
              <li>
                <Link href="/programs" className="text-slate-400 hover:text-white transition-colors duration-200">
                  Research Projects
                </Link>
              </li>
              <li>
                <Link href="/programs" className="text-slate-400 hover:text-white transition-colors duration-200">
                  Technical Training
                </Link>
              </li>
              <li>
                <Link href="/programs" className="text-slate-400 hover:text-white transition-colors duration-200">
                  Skill Workshops
                </Link>
              </li>
            </ul>
          </div>

          {/* Research & Links */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-6">Research</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/research" className="text-slate-400 hover:text-white transition-colors duration-200">
                  Microbiology
                </Link>
              </li>
              <li>
                <Link href="/research" className="text-slate-400 hover:text-white transition-colors duration-200">
                  Biotechnology
                </Link>
              </li>
              <li>
                <Link href="/research" className="text-slate-400 hover:text-white transition-colors duration-200">
                  Biochemistry
                </Link>
              </li>
              <li>
                <Link href="/publications" className="text-slate-400 hover:text-white transition-colors duration-200">
                  Publications Archive
                </Link>
              </li>
              <li>
                <Link href="/collaborations" className="text-slate-400 hover:text-white transition-colors duration-200">
                  Industry Collaborations
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex gap-2.5 items-start">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  143/63, Thuraiyur Road, Namakkal - 637 001.
                </span>
              </li>
              <li className="flex gap-2.5 items-center">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <span>+91 99402 92388</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <a href="mailto:chromoparkrl@gmail.com" className="hover:text-white transition-colors duration-200">
                  chromoparkrl@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </Container>
      </div>

      {/* Footer Bottom Bar */}
      <div className="border-t border-slate-800 py-8 text-xs text-slate-500 bg-[#031521]">
        <Container className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {currentYear} Chromopark Research Centre. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300 transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors duration-200">Terms of Service</a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
