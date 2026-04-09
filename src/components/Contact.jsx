import { motion } from "framer-motion";
import { itemInView, sectionInView } from "../lib/motion";
import { FaUser, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import contactRobot from "../assets/contact_robot.png";

const MotionSection = motion.section;
const MotionDiv = motion.div;

export default function Contact() {
  const contactInfo = [
    { id: 1, icon: FaUser, text: "Mustafa Amin" },
    { id: 2, icon: FaMapMarkerAlt, text: "Mansoura, Egypt" },
    { id: 3, icon: FaPhoneAlt, text: "+201065155022", link: "https://wa.me/201065155022" },
    { id: 4, icon: FaEnvelope, text: "moustafa.amin.789@gmail.com", link: "mailto:moustafa.amin.789@gmail.com" },
  ];

  return (
    <MotionSection
      id="contact"
      className="scroll-mt-24 pt-20 pb-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={sectionInView}
    >
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white tracking-wide">
          Contact <span className="text-cyan-400">Me</span>
        </h2>
      </div>

      <div className="mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-20">
        {/* Left Side: Image */}
        <MotionDiv variants={itemInView} className="w-full md:w-1/2 flex justify-center">
          <img 
            src={contactRobot} 
            alt="3D Robot Character" 
            className="w-full max-w-[320px] object-contain drop-shadow-[0_0_40px_rgba(34,211,238,0.2)]"
          />
        </MotionDiv>

        {/* Right Side: Info */}
        <MotionDiv variants={itemInView} className="w-full md:w-1/2 flex flex-col space-y-6">
          <div className="relative pl-5 py-1 mb-2">
            <div className="absolute left-0 top-0 bottom-0 w-2.5 border-l-[3.5px] border-t-[3.5px] border-b-[3.5px] border-cyan-400 rounded-l-md"></div>
            <h3 className="text-2xl font-bold text-white leading-none flex items-center h-full">
              Lets&nbsp;<span className="text-cyan-400">Talk!</span>
            </h3>
          </div>
          
          <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-4">
            Feel free to reach out through any means, I am always ready to connect and work together.
          </p>

          <div className="flex flex-col gap-4">
            {contactInfo.map((item) => {
              const Wrapper = item.link ? "a" : "div";
              const wrapProps = item.link 
                ? { href: item.link, target: item.link.startsWith("mailto") ? undefined : "_blank", rel: "noopener noreferrer" } 
                : {};
                
              return (
                <Wrapper 
                  key={item.id} 
                  {...wrapProps}
                  className="flex items-center gap-2 lg:gap-4 group cursor-pointer"
                >
                  <div className="flex items-center justify-center w-12 h-12 bg-[#121820] border border-slate-700/80 rounded-sm shrink-0 transition-colors group-hover:border-cyan-400/60 shadow-sm">
                    <item.icon className="w-[18px] h-[18px] text-cyan-400" />
                  </div>
                  <div className="flex items-center justify-center flex-1 h-12 px-2 bg-[#121820] border border-slate-700/80 rounded-sm transition-colors group-hover:border-cyan-400/60 shadow-sm min-w-0">
                    <span className="text-[12px] sm:text-sm font-semibold text-cyan-400 text-center tracking-wide truncate">{item.text}</span>
                  </div>
                </Wrapper>
              );
            })}
          </div>
        </MotionDiv>
      </div>
    </MotionSection>
  );
}
