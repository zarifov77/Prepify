import React from 'react';

interface FooterProps {
  onAdmin?: () => void;
  onGoHome?: () => void;
  onAbout?: () => void;
  onBlog?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onAdmin, onGoHome, onAbout, onBlog }) => {
  const handleAdminSecret = () => {
    const password = prompt("Enter Admin Password:");
    if (password === "admin123") {
      if (onAdmin) onAdmin();
    } else {
      alert("Unauthorized Access.");
    }
  };

  return (
    <footer className="bg-[#0D0707] text-[#EFE6DE] pt-20 pb-10 border-t border-[#9A0002]/20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <button
              onClick={onGoHome}
              className="text-4xl font-black text-[#9A0002] tracking-tighter hover:opacity-80 transition-opacity uppercase"
            >
              PREPIFY
            </button>
            <p className="text-[#EFE6DE]/50 text-sm leading-relaxed font-bold max-w-xs">
              The world's most advanced digital exam preparation platform. Empowering high achievers through AI-driven simulation.
            </p>
            <div className="pt-4">
              <a
                href="https://t.me/prepifyecosystem"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-white/5 px-6 py-3 rounded-2xl hover:bg-[#9A0002]/20 transition-all border border-white/5 group w-fit"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#9A0002]" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.944 0C5.352 0 0 5.352 0 11.944c0 6.592 5.352 11.944 11.944 11.944 6.592 0 11.944-5.352 11.944-11.944C23.888 5.352 18.536 0 11.944 0zm5.833 8.333l-2.014 9.507c-.144.653-.532.812-1.077.507l-3.056-2.25-1.472 1.422c-.164.164-.301.301-.617.301l.219-3.111 5.667-5.12c.246-.219-.054-.341-.383-.123l-7.005 4.411-3.014-.942c-.655-.205-.668-.655.137-.969l11.782-4.542c.546-.205 1.025.123.832.809z" />
                </svg>
                <span className="text-sm font-bold">Community</span>
              </a>
            </div>
          </div>

          {/* Platform Column */}
          <div>
            <h4 className="font-black mb-8 text-[10px] uppercase tracking-[0.3em] text-[#9A0002]">Platform</h4>
            <ul className="space-y-4 text-[#EFE6DE]/70 text-sm font-bold">
              <li><button onClick={onGoHome} className="hover:text-[#9A0002] transition-colors">Digital SAT</button></li>
              <li><button onClick={onGoHome} className="hover:text-[#9A0002] transition-colors">IELTS Academic</button></li>
              <li><button onClick={onGoHome} className="hover:text-[#9A0002] transition-colors">Practice Tests</button></li>
              <li><button onClick={onGoHome} className="hover:text-[#9A0002] transition-colors">Score Calculator</button></li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-black mb-8 text-[10px] uppercase tracking-[0.3em] text-[#9A0002]">Company</h4>
            <ul className="space-y-4 text-[#EFE6DE]/70 text-sm font-bold">
              <li><button onClick={onAbout} className="hover:text-[#9A0002] transition-colors">About Us</button></li>
              <li><button onClick={onBlog} className="hover:text-[#9A0002] transition-colors">Blog</button></li>
              <li><button className="hover:text-[#9A0002] transition-colors">Careers</button></li>
              <li><button className="hover:text-[#9A0002] transition-colors">Contact</button></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-[#EFE6DE]/30 text-[10px] font-black uppercase tracking-widest gap-4">
          <p>© {new Date().getFullYear()} PREPIFY Technologies Inc.</p>
          <button
            onClick={handleAdminSecret}
            className="hover:text-[#9A0002] transition-colors opacity-0 hover:opacity-100 cursor-default"
          >
            Admin Panel
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;