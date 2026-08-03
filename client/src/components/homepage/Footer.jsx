import {
  Mail,
  Heart,
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid lg:grid-cols-4 gap-10">

          {/* Logo */}

          <div>

            <div className="flex items-center gap-3">

              <div className="w-12 h-12 rounded-xl bg-[#1E3A8A] flex items-center justify-center">

                <span className="text-white text-xl font-bold">
                  N
                </span>

              </div>

              <div>

                <h2 className="font-bold text-2xl text-white">

                  Nagrik AI

                </h2>

                <p className="text-sm text-slate-400">

                  Government Services Simplified

                </p>

              </div>

            </div>

            <p className="mt-6 leading-8 text-slate-400">

              AI-powered citizen assistant helping Indians understand
              government procedures, documents, fees and timelines.

            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-white font-semibold mb-5">

              Quick Links

            </h3>

            <ul className="space-y-3">

              <li>
                <Link to="/">Home</Link>
              </li>

              <li>
                <Link to="/services">Services</Link>
              </li>

              <li>
                <Link to="/chat">AI Assistant</Link>
              </li>

              <li>
                <Link to="/about">About</Link>
              </li>

              <li>
                <Link to="/contact">Contact</Link>
              </li>

              <li>
                <Link to="/help-center">Help Center</Link>
              </li>

              <li>
                <Link to="/privacy-policy">Privacy Policy</Link>
              </li>

              <li>
                <Link to="/terms">Terms & Conditions</Link>
              </li>

            </ul>

          </div>

          {/* Popular Services */}

          <div>

            <h3 className="text-white font-semibold mb-5">

              Popular Services

            </h3>

            <ul className="space-y-3">

              <li>Income Certificate</li>

              <li>Birth Certificate</li>

              <li>Domicile Certificate</li>

              <li>Caste Certificate</li>

              <li>Marriage Certificate</li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-white font-semibold mb-5">

              Connect

            </h3>

            <div className="space-y-4">

              <a
                href="mailto:hello@nagrikai.com"
                className="flex items-center gap-3 hover:text-white transition"
              >

                <Mail size={18} />

                hello@nagrikai.com

              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-white transition"
              >

                {/* <Github size={18} /> */}

                GitHub

              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-white transition"
              >

                {/* <Linkedin size={18} /> */}

                LinkedIn

              </a>

            </div>

          </div>

        </div>

        {/* Divider */}

        <div className="border-t border-slate-800 mt-14 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-sm text-slate-500">

            © {new Date().getFullYear()} Nagrik AI. All rights reserved.

          </p>

          <p className="flex items-center gap-2 text-sm text-slate-500">

            Made with

            <Heart
              size={16}
              className="text-red-500 fill-red-500"
            />

            in India 🇮🇳

          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;