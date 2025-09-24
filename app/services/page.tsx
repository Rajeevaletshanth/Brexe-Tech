"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Code, Brain, Globe, Shield, Blocks, Rocket, Users, Building, FlagIcon as Government } from "lucide-react"
import AnimatedSection from "@/components/animated-section"
import AnimatedCard from "@/components/animated-card"
import HeroSection from "@/components/hero-section"
import ServiceDialog from "@/components/service-dialog"

const services = [
  {
    icon: Code,
    title: "Custom Software Development",
    description:
      "From backend systems to cross-platform apps, we architect enterprise-grade solutions tailored to your ecosystem.",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80",
    features: [
      "Web, mobile, and cloud platforms",
      "API-first architecture",
      "AI/ML integrations",
      "DevOps and deployment pipelines",
    ],
    details: [
      "Full-stack web applications with modern frameworks",
      "Cross-platform mobile apps for iOS and Android",
      "Cloud-native architecture on AWS, Azure, GCP",
      "Microservices and serverless implementations",
      "Legacy system modernization and migration",
      "Performance optimization and scalability planning",
    ],
    technologies: [
      "React",
      "Node.js",
      "Python",
      "AWS",
      "Docker",
      "Kubernetes",
      "PostgreSQL",
      "MongoDB",
      "GraphQL",
      "TypeScript",
    ],
  },
  {
    icon: Brain,
    title: "Artificial Intelligence Solutions",
    description:
      "We design ethical, adaptive, and context-aware AI models - transforming how systems think, respond, and learn.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    features: [
      "Predictive analytics & automation",
      "Gaze/emotion/user behavior interpretation",
      "Model training, validation & deployment",
      "AI + human interaction frameworks",
    ],
    details: [
      "Custom machine learning model development",
      "Computer vision and image recognition systems",
      "Natural language processing and chatbots",
      "Predictive analytics for business intelligence",
      "AI-powered automation and workflow optimization",
      "Ethical AI implementation with bias detection",
    ],
    technologies: [
      "TensorFlow",
      "PyTorch",
      "OpenAI",
      "Hugging Face",
      "scikit-learn",
      "OpenCV",
      "NLTK",
      "MLflow",
      "Jupyter",
      "CUDA",
    ],
  },
  {
    icon: Globe,
    title: "IoT & Embedded Systems",
    description: "BREXE delivers intelligent orchestration for connected devices, sensors, and smart environments.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    features: [
      "Device firmware and control logic",
      "Real-time multi-device sync",
      "Edge computing frameworks",
      "Secure IoT network layers",
    ],
    details: [
      "Custom firmware development for embedded devices",
      "IoT platform architecture and implementation",
      "Real-time data processing and analytics",
      "Edge computing solutions for low-latency applications",
      "Industrial IoT systems for manufacturing",
      "Smart home and building automation systems",
    ],
    technologies: [
      "Arduino",
      "Raspberry Pi",
      "ESP32",
      "LoRaWAN",
      "MQTT",
      "CoAP",
      "Zigbee",
      "Bluetooth",
      "5G",
      "Edge AI",
    ],
  },
  {
    icon: Shield,
    title: "Cybersecurity & Privacy Engineering",
    description:
      "Digital security starts at the foundation. We help organizations secure their platforms and protect their users.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    features: [
      "Threat modeling and architecture review",
      "Secure authentication flows",
      "Data masking, encryption, and privacy logic",
      "Regulatory advisory (GDPR, ePrivacy, etc.)",
    ],
    details: [
      "Comprehensive security audits and penetration testing",
      "Zero-trust architecture implementation",
      "Identity and access management systems",
      "Data encryption and privacy-preserving technologies",
      "Compliance frameworks (GDPR, HIPAA, SOC2)",
      "Incident response and security monitoring",
    ],
    technologies: ["OAuth", "JWT", "AES", "RSA", "TLS", "VPN", "SIEM", "Vault", "Keycloak", "OWASP"],
  },
  {
    icon: Blocks,
    title: "Blockchain-Enabled Systems",
    description:
      "We develop blockchain-powered modules that introduce transparency, traceability, and smart automation.",
    image:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    features: [
      "Smart contract development",
      "Verifiable data & access trails",
      "Decentralized identity & access control",
      "Tokenized systems & ledgers",
    ],
    details: [
      "Smart contract development and auditing",
      "DeFi protocol design and implementation",
      "NFT marketplaces and digital asset platforms",
      "Supply chain transparency solutions",
      "Decentralized identity management systems",
      "Cross-chain interoperability solutions",
    ],
    technologies: [
      "Solidity",
      "Ethereum",
      "Polygon",
      "Hyperledger",
      "IPFS",
      "Web3.js",
      "Truffle",
      "Hardhat",
      "MetaMask",
      "Chainlink",
    ],
  },
  {
    icon: Rocket,
    title: "Innovation Lab & IP Consulting",
    description: "We collaborate with select partners on cutting-edge research and development initiatives.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    features: [
      "Product prototyping and R&D",
      "Deep-tech innovation strategies",
      "Licensing our proprietary IP",
      "Building white-label tech under NDA",
    ],
    details: [
      "Rapid prototyping and proof-of-concept development",
      "Patent research and intellectual property strategy",
      "Technology transfer and licensing agreements",
      "Innovation workshops and design thinking sessions",
      "Startup incubation and acceleration programs",
      "Research collaboration with universities and institutes",
    ],
    technologies: ["3D Printing", "CAD", "Figma", "Unity", "Blender", "MATLAB", "LabVIEW", "Git", "Jira", "Confluence"],
  },
]

const clientTypes = [
  {
    icon: Building,
    title: "Enterprises",
    description: "Modernizing tech stacks and scaling operations with enterprise-grade solutions",
  },
  {
    icon: Users,
    title: "Founders & Startups",
    description: "Bold product ideas and rapid development with agile methodologies",
  },
  {
    icon: Government,
    title: "Government & Institutions",
    description: "Solving future challenges with secure, compliant, and scalable solutions",
  },
]

const processSteps = [
  { step: "01", title: "Discovery", desc: "Understanding your needs and challenges" },
  { step: "02", title: "Strategy", desc: "Crafting the perfect solution approach" },
  { step: "03", title: "Development", desc: "Building with precision and quality" },
  { step: "04", title: "Delivery", desc: "Deploying and supporting your solution" },
]

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<(typeof services)[0] | null>(null)

  return (
    <div className="pt-17">
      {/* Hero Section */}
      <HeroSection
  // backgroundImage="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80&grayscale"
  backgroundImage="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80&grayscale"
  title="Our Services"
  description="We provide high-impact technology services across strategic domains. Each service is designed to address today's most pressing digital needs - securely, intelligently, and at scale."
  height="md"
  //  style={{ filter: 'grayscale(100%)' }}
/>





      {/* Process Section */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Process</h2>
            <p className="text-lg text-gray-600">How we deliver exceptional results</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {processSteps.map((item, index) => (
              <AnimatedCard key={item.step} delay={index * 0.1}>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{item.step}</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Services Grid */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <AnimatedCard
                key={service.title}
                delay={index * 0.1}
                className="h-full cursor-pointer group"
                onClick={() => setSelectedService(service)}
              >
                <div className="flex flex-col h-full">
                  <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                      style={{ backgroundImage: `url(${service.image})` }}
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                    <div className="absolute top-4 left-4">
                      <div className="inline-flex items-center justify-center w-10 h-10 bg-white/20 backdrop-blur-sm text-white rounded-lg">
                        <service.icon size={20} />
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 mb-4 flex-grow">{service.description}</p>

                  <div className="space-y-2">
                    {service.features.slice(0, 3).map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <span className="text-blue-600 text-sm font-medium group-hover:underline">Learn More →</span>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Service Dialog */}
      {selectedService && (
        <ServiceDialog isOpen={!!selectedService} onClose={() => setSelectedService(null)} service={selectedService} />
      )}

      {/* Who We Work With */}
      <AnimatedSection className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Who We Work With</h2>
            <p className="text-lg text-gray-600">
              We collaborate with diverse organizations to bring innovative solutions to life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {clientTypes.map((client, index) => (
              <AnimatedCard key={client.title} delay={index * 0.1}>
                <div className="text-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-lg mb-4"
                  >
                    <client.icon size={24} />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{client.title}</h3>
                  <p className="text-gray-600 text-sm">{client.description}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>


    </div>
  )
}
