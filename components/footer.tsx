"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useState } from "react"
import { Mail, Phone, MapPin, Linkedin, Twitter } from "lucide-react"
import ServiceDialog from "./service-dialog"
import { services as servicesData } from "./service-data"

const footerLinks = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ],
  services: [
    { name: "Software Development", href: "#" },
    { name: "AI Solutions", href: "#" },
    { name: "Cybersecurity", href: "#" },
    { name: "IoT Systems", href: "#" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms of Service", href: "/terms-of-service" },
    { name: "NDA Request", href: "/nda-request" },
  ],
}

const serviceTitleMapping: { [key: string]: string } = {
  "Software Development": "Custom Software Development",
  "AI Solutions": "Artificial Intelligence Solutions",
  "Cybersecurity": "Cybersecurity & Privacy Engineering",
  "IoT Systems": "IoT & Embedded Systems",
};


export default function Footer() {
  const [selectedService, setSelectedService] = useState<(typeof servicesData)[0] | null>(null)

  const handleServiceClick = (serviceName: string) => {
    const mappedTitle = serviceTitleMapping[serviceName];
    const service = servicesData.find((s) => s.title === mappedTitle);
    if (service) {
      setSelectedService(service);
    }
  };

  return (
    <>
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="mb-4">
                <span
                  className="text-3xl font-bold text-white tracking-wider"
                  style={{ fontFamily: "SF Pro Display, system-ui, -apple-system, sans-serif" }}
                >
                  BREXE
                </span>
                <div className="h-0.5 w-full flex mt-1">
                  <div className="flex-1 bg-green-600" />
                  <div className="flex-1 bg-white" />
                  <div className="flex-1 bg-red-600" />
                </div>
              </div>
              <p className="text-gray-400 mb-4 text-sm">
                Empowering the future of technology through innovative solutions in AI, cybersecurity, and smart systems.
              </p>
              <div className="flex space-x-4">
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Linkedin size={20} />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Twitter size={20} />
                </motion.a>
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Services</h3>
              <ul className="space-y-2">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => handleServiceClick(link.name)}
                      className="text-gray-400 hover:text-white transition-colors text-sm text-left"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <div className="space-y-3">
                <div className="flex items-center text-gray-400 text-sm">
                  <Mail size={16} className="mr-2 flex-shrink-0" />
                  <span>info@brexe.com</span>
                </div>
                <div className="flex items-center text-gray-400 text-sm">
                  <Phone size={16} className="mr-2 flex-shrink-0" />
                  <span>+39 351 4359 647</span>
                </div>
                <div className="flex items-center text-gray-400 text-sm">
                  <MapPin size={16} className="mr-2 flex-shrink-0" />
                  <span>Piazza Velasca 3, Milano 20122, Italy</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2025 BREXE SRL. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
      {selectedService && (
        <ServiceDialog isOpen={!!selectedService} onClose={() => setSelectedService(null)} service={selectedService} />
      )}
    </>
  )
}