"use client"

import { motion } from "framer-motion"
import { Shield, Target, Users, Globe, Award } from "lucide-react"
import AnimatedSection from "@/components/animated-section"
import AnimatedCard from "@/components/animated-card"
import HeroSection from "@/components/hero-section"

const values = [
  {
    icon: Shield,
    title: "Trust by Design",
    description: "Everything we build begins with ethical, human-first foundations and security at its core.",
  },
  {
    icon: Target,
    title: "Precision Innovation",
    description: "We balance radical ideas with rigorous execution and proven methodologies.",
  },
  {
    icon: Users,
    title: "Confidentiality",
    description: "Your privacy and intellectual property are our highest priorities in every project.",
  },
  {
    icon: Globe,
    title: "Long-Term Impact",
    description: "We build for scalability, security, and sustainability that lasts for decades.",
  },
]

const regions = [
  {
    name: "Europe",
    desc: "Italian Headquarters & EU Operations",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  },
  {
    name: "North America",
    desc: "Strategic Partnerships & Innovation Hubs",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  },
  {
    name: "Asia-Pacific",
    desc: "Technology Networks & R&D Centers",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  },
  {
    name: "Remote-first",
    desc: "Global Talent & Distributed Teams",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2084&q=80",
  },
]

const timeline = [
  {
    year: "2023",
    title: "Foundation",
    description: "BREXE was founded with a vision to solve problems others ignore through innovation-first approach.",
  },
  {
    year: "2024",
    title: "Global Expansion",
    description: "Expanded operations across Europe and established strategic partnerships in North America.",
  },
  {
    year: "2024",
    title: "AI Innovation",
    description: "Launched our AI division and delivered breakthrough solutions in automation and intelligence.",
  },
  {
    year: "2024",
    title: "Industry Leadership",
    description: "Recognized as a leading technology innovator with 10+ successful projects delivered globally.",
  },
  {
    year: "2025",
    title: "First Patent",
    description: "Secured our first deep-tech patents and established our R&D methodology.",
  }
]


export default function AboutPage() {
  return (
    <div className="pt-17">
      {/* Hero Section */}
      <HeroSection
        backgroundImage="https://img.freepik.com/free-photo/guy-shows-document-girl-group-young-freelancers-office-have-conversation-working_146671-13569.jpg?t=st=1752750895~exp=1752754495~hmac=259f3588c0d309d1d9e47b7bbd76ec658c24c4cd5494dc1664a7204648facac4&w=996"
        title="About Us"
        description="A technology company headquartered in Italy, built at the intersection of software engineering, artificial intelligence, cybersecurity, and emerging technologies."
        height="md"
      />

      {/* Who We Are */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Who We Are</h2>
              <p className="text-lg text-gray-600 mb-6">
                BREXE is a technology company headquartered in Italy, built at the intersection of software engineering,
                artificial intelligence, cybersecurity, and emerging technologies like IoT and Blockchain.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                We exist to build technology that protects, empowers, and scales - not just for today's industries, but
                for tomorrow's standards.
              </p>
              {/* <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">10+</div>
                  <div className="text-sm text-gray-600">Projects Delivered</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">5+</div>
                  <div className="text-sm text-gray-600">Countries Served</div>
                </div>
              </div> */}
            </div>
            <motion.div whileHover={{ scale: 1.02 }} className="relative h-96 rounded-lg overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url(https://img.freepik.com/free-photo/team-looking-futuristic-digital-interface-office_23-2151966687.jpg?t=st=1751986979~exp=1751990579~hmac=73300c9e3a9036b310c7225d91ac1c1374632497c45d213e0dcfe686b08f034f&w=826)",
                }}
              />
              <div className="absolute inset-0 bg-black/20" />
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      

      {/* Our Story Timeline */}
      {/* <AnimatedSection className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Founded with a single goal - to solve problems others ignore - BREXE has evolved into a multidisciplinary
              powerhouse that blends R&D, design thinking, and enterprise delivery.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-200"></div>
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className={`relative flex items-center mb-12 ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
              >
                <div className={`w-5/12 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                  <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                    <div className="text-blue-600 font-bold text-lg mb-2">{item.year}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection> */}

      {/* Vision Section */}
      <AnimatedSection className="py-20 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div whileHover={{ scale: 1.02 }} className="relative h-96 rounded-lg overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url(https://img.freepik.com/free-photo/technology-concept-with-futuristic-element_23-2151910963.jpg?t=st=1751987029~exp=1751990629~hmac=493cf538ee86db9ce2f4be16fa51d572e14f6a1aefe2f76b8ce330700bccf7cf&w=826)",
                }}
              />
              <div className="absolute inset-0 bg-black/20" />
            </motion.div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Vision</h2>
              <p className="text-lg text-gray-600 mb-6">
                To become Europe's most forward-thinking tech lab, delivering privacy-centric, intelligence-driven
                solutions to power a safer, smarter, and more ethical digital future.
              </p>
              <p className="text-lg text-gray-600">
                We envision a world where technology serves humanity's best interests, where innovation is guided by
                ethical principles, and where digital solutions enhance rather than replace human capabilities.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Our Values */}
      <AnimatedSection className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Values</h2>
            <p className="text-lg text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <AnimatedCard key={value.title} delay={index * 0.1}>
                <div className="text-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-lg mb-4"
                  >
                    <value.icon size={24} />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 text-sm">{value.description}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Where We Work */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Where We Work</h2>
            <p className="text-lg text-gray-600">Global Impact – Italian Headquarters</p>
            <p className="text-base text-gray-500 mt-4">
              From our base in Italy, we serve international clients, IP partners, and R&D networks across:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {regions.map((region, index) => (
              // <AnimatedCard key={region.name} delay={index * 0.1} className="p-0 overflow-hidden">
                              <AnimatedCard key={region.name} delay={index * 0.1} className="p-0 overflow-hidden" >
                <div className="relative h-48">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${region.image})` }}
                  />
                  <div className="absolute inset-0 bg-black/50" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-lg font-semibold mb-1">{region.name}</h3>
                    <p className="text-sm text-gray-200">{region.desc}</p>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Legal Structure */}
      <AnimatedSection className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Robust Information Security Practices</h2>
              <p className="text-lg text-gray-600 mb-6">
                At BREXE SRL, we prioritize the security and confidentiality of our proprietary assets and client projects through stringent 
                internal information security policies and industry best practices, ensuring a safe and reliable innovation environment.
              </p>
              {/* <p className="text-lg text-gray-600 mb-6">
                We are eligible for Italy's Patent Box regime, offering substantial tax advantages for technology-based
                intellectual property, which allows us to reinvest more in R&D and innovation.
              </p> */}
              {/* <div className="flex items-center space-x-4">
                <Award className="w-8 h-8 text-blue-600" />
                <span className="text-gray-700 font-medium">ISO 27001 Certified for Information Security</span>
              </div> */}
            </div>
            <motion.div whileHover={{ scale: 1.02 }} className="relative h-96 rounded-lg overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url(https://img.freepik.com/free-photo/cybersecurity-concept-illustration_23-2151883584.jpg?t=st=1752751449~exp=1752755049~hmac=622cbaf941327c768823ac9be7dcc5f2878b2ecf194f62bb9572913fdda1503f&w=996)",
                }}
              />
              <div className="absolute inset-0 bg-black/20" />
            </motion.div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}
