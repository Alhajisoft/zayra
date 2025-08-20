"use client";
import React, { useState } from "react";
import { Mail, Twitter, Facebook, Instagram, Github } from "lucide-react";

interface FooterSection {
  title: string;
  links: string[];
}

const footerSections: FooterSection[] = [
  {
    title: "COMPANY",
    links: ["About", "Features", "Works", "Career"],
  },
  {
    title: "HELP",
    links: [
      "Customer Support",
      "Delivery Details",
      "Terms & Conditions",
      "Privacy Policy",
    ],
  },
  {
    title: "FAQ",
    links: ["Account", "Manage Deliveries", "Orders", "Payments"],
  },
  {
    title: "RESOURCES",
    links: [
      "Free eBooks",
      "Development Tutorial",
      "How to - Blog",
      "Youtube Playlist",
    ],
  },
];

// Social icons (Lucide)
const socialIcons = [
  { name: "Twitter", icon: Twitter },
  { name: "Facebook", icon: Facebook },
  { name: "Instagram", icon: Instagram },
  { name: "GitHub", icon: Github },
];

// Payment methods (images instead of lucide)
const paymentMethods = [
  { name: "Credit Card", src: "/master.png" },
  { name: "Bank Transfer", src: "/visa.png" },
  { name: "Wallet", src: "/paypal.png" },
  { name: "Ticket", src: "/google.png" },
  { name: "Coins", src: "/apple.png" },
];

const Footer: React.FC = () => {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = () => {
    if (email) {
      console.log("Newsletter signup:", email);
      setEmail("");
    }
  };

  return (
    <footer className="bg-gray-100 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        {/* Newsletter Section */}
        <div className="bg-black text-white rounded-2xl p-6 sm:p-8 mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="lg:max-w-md">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
                STAY UPTO DATE ABOUT OUR LATEST OFFERS
              </h2>
            </div>

            <div className="flex flex-col gap-3 lg:min-w-80">
              <div className="flex flex-col gap-3">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-full text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
                  />
                </div>
                <button
                  onClick={handleNewsletterSubmit}
                  className="w-full bg-white text-black font-semibold py-3 px-6 rounded-full hover:bg-gray-100 transition-colors duration-200"
                >
                  Subscribe to Newsletter
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-black mb-4">
              SHOP.CO
            </h2>
            <p className="text-gray-600 text-sm mb-6 max-w-xs">
              We have clothes that suits your style and which you're proud to
              wear. From women to men.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {socialIcons.map((social, index) => {
                const Icon = social.icon;
                return (
                  <button
                    key={index}
                    className="w-8 h-8 bg-white border border-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors duration-200"
                    aria-label={social.name}
                  >
                    <Icon className="w-4 h-4 text-gray-600" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index} className="lg:col-span-1">
              <h3 className="font-semibold text-black mb-4 text-sm tracking-wide">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-gray-600 text-sm hover:text-black transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-gray-500 text-sm">
              Shop.co © 2000-2023, All Rights Reserved
            </p>

            {/* Payment Methods */}
            <div className="flex items-center gap-3">
              {paymentMethods.map((method, index) => (
                <div
                  key={index}
                  className="w-10 h-6 sm:w-12 sm:h-8 md:w-14 md:h-10 bg-white border border-gray-200 rounded flex items-center justify-center"
                >
                  <img
                    src={method.src}
                    alt={method.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
