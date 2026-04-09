import { FaGithub, FaLinkedinIn, FaWhatsapp, FaTelegramPlane } from "react-icons/fa";

export default function Footer() {
  const socials = [
    { id: 1, icon: FaLinkedinIn, link: "https://www.linkedin.com/in/mustafa-amin-74b03325b/" },
    { id: 2, icon: FaGithub, link: "https://github.com/mostafaa14" },
    { id: 3, icon: FaWhatsapp, link: "https://wa.me/201065155022" },
    { id: 4, icon: FaTelegramPlane, link: "https://t.me/Nino_20" },
  ];

  return (
    <footer className="py-8 mt-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col md:flex-row items-center justify-between gap-5 px-6 md:px-10">
        
        {/* Left Side: Logo/Name */}
        <div className="text-base font-semibold tracking-[0.2em] text-cyan-300 md:text-lg text-center md:text-left">
          Mustafa Amin
        </div>

        {/* Right Side: Social Icons */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-center">
          {socials.map((social) => (
            <a
              key={social.id}
              href={social.link}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center w-10 h-10 border border-cyan-400 rounded-md text-cyan-400 transition-all hover:bg-cyan-400 hover:text-[#121820]"
            >
              <social.icon className="w-[18px] h-[18px]" />
            </a>
          ))}
        </div>

      </div>
    </footer>
  );
}
