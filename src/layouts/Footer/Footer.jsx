import logo from "../../assets/logo.png";
import {
  FaFacebook,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
  FaLocationDot,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa6";
export default function Footer() {
  return (

      <footer className="relative overflow-hidden bg-primary w-full">
        <div className="absolute top-0 left-0 right-0 transform translate-y-[-1px]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="w-full h-32"
          >
            <defs>
              <linearGradient
                id="footerGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="white" />
                <stop offset="50%" stopColor="white" />
                <stop offset="100%" stopColor="white" />
              </linearGradient>
            </defs>
            <path
              fill="url(#footerGradient)"
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,
            82.39-16.72,168.19-17.73,250.45-.39C823.78,31,
            906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,
            214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,
            56.44Z"
            ></path>
          </svg>
        </div>

        <div className="max-w-6xl mx-auto px-6 pt-20 pb-10 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            <div>
              <img src={logo} alt="Cat Blog Logo" className="mb-4 w-14" />
              <h2 className="text-lg font-bold text-darkText mb-3">
                Cats Blog
              </h2>
              <p className="text-sm text-lightText leading-relaxed">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Mollitia iure quae est, perspiciatis cum rem? 🐾
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold text-darkText mb-3">
                Quik Links
              </h3>
              <ul className="space-y-2 text-sm">
                {["Home", "Blog", "Cats Photo", "Contact"].map(
                  (item, index) => {
                    return (
                      <li key={index}>
                        <a
                          href="#"
                          className="text-lightText hover:text-lightText transition-colors"
                        >
                          {item}
                        </a>
                      </li>
                    );
                  }
                )}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold text-darkText mb-3">
                Contact Us
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-lightText">
                  <FaEnvelope className="text-lightText" /> info@catblog.com
                </div>
                <div className="flex items-center gap-2 text-lightText">
                  <FaPhone className="text-lightText" /> +20 100 123 4567
                </div>
                <div className="flex items-center gap-2 text-lightText">
                  <FaLocationDot className="text-lightText" /> القاهرة، مصر
                </div>
              </div>

              <div className="flex gap-3 mt-4">
                {[
                  { icon: FaFacebook, href: "#", label: "فيسبوك" },
                  { icon: FaInstagram, href: "#", label: "انستجرام" },
                  { icon: FaXTwitter, href: "#", label: "تويتر" },
                  { icon: FaYoutube, href: "#", label: "يوتيوب" },
                ].map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      aria-label={social.label}
                      className="p-2 rounded-md bg-white/10 text-darkText hover:bg-lightText hover:text-darkText transition-all duration-300"
                    >
                      <Icon size={18} color="darkText" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-10 font-bold border-t border-white/10 pt-4 text-center text-xs text-darkText">
            © {new Date().getFullYear()} Cat Blog. All Rights Is Saved
          </div>
        </div>
      </footer>  )
}
