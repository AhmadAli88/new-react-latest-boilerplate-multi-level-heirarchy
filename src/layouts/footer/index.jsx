import { FaInstagram, FaFacebook, FaLinkedin, FaYoutube } from "react-icons/fa";
import Logo from "../../assets/website_images/logo.png";

export default function Footer() {
  const socials = [
    { icon: <FaInstagram size={20} />, link: "#" },
    { icon: <FaFacebook size={20} />, link: "#" },
    { icon: <FaLinkedin size={20} />, link: "#" },
    { icon: <FaYoutube size={20} />, link: "#" },
  ];

  const companyLinks = [
    { name: "Contact us", link: "#" },
    { name: "About us", link: "#" },
    { name: "FAQs", link: "#" },
  ];

  const resourcesLinks = [
    { name: "Privacy Policy", link: "#" },
    { name: "Term of Conditions", link: "#" },
    { name: "Cookie Policy", link: "#" },
  ];

  const bottomLinks = [
    { name: "Privacy Policy", link: "#" },
    { name: "Term of Conditions", link: "#" },
    { name: "Data Security", link: "#" },
    { name: "Imprint", link: "#" },
    { name: "Contact us", link: "#" },
  ];

  return (
    <footer className="bg-black text-gray-300 px-6 md:px-20 py-12">
      {/* Top Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-gray-700 pb-10">
        
        <div className="lg:col-span-2">
          <img src={Logo} alt="Flexoopp Logo" className="w-32 h-auto object-contain" />
          <p className="mt-4 text-sm font-satoshi-medium text-priText leading-6">
            Flexopp is a service booking platform that connects clients with
            verified professionals for real-world jobs—offering streamlined
            scheduling, payments, and dispute resolution.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4 mt-6">
            {socials.map((social, index) => (
              <a
                key={index}
                href={social.link}
                className="hover:text-white transition"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="text-white font-semibold mb-3">Company</h3>
          <ul className="space-y-2 text-sm">
            {companyLinks.map((item, index) => (
              <li key={index}>
                <a href={item.link} className="hover:text-white">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources Links */}
        <div>
          <h3 className="text-white font-semibold mb-3">Resources</h3>
          <ul className="space-y-2 text-sm">
            {resourcesLinks.map((item, index) => (
              <li key={index}>
                <a href={item.link} className="hover:text-white">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Newsletter */}
      <div className="border-b border-gray-700 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          <div>
            <h3 className="text-white font-semibold">Join our newsletter</h3>
            <p className="text-sm mt-1 mb-4">
              Keep up to date with everything Refinance.
            </p>
          </div>
          <form className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded-md bg-transparent border border-gray-600 text-white focus:outline-none focus:border-blue-400"
            />
            <button
              type="submit"
              className="px-6 py-2 rounded-md bg-gradient-to-r from-gray-700 to-gray-900 hover:from-blue-600 hover:to-blue-800 transition text-white border border-transparent"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6 text-xs text-gray-400">
        <div className="flex flex-wrap justify-center lg:justify-start gap-3">
          {bottomLinks.map((item, index) => (
            <span key={index} className="flex items-center gap-2">
              <a href={item.link} className="hover:text-white">
                {item.name}
              </a>
              {index !== bottomLinks.length - 1 && <span>•</span>}
            </span>
          ))}
        </div>
        <p className="text-center lg:text-right text-gray-500">
          © 2025, Flexopp. All rights reserved
        </p>
      </div>
    </footer>
  );
}
