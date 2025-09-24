"use client"
import { motion } from "framer-motion"
import { Shield, Database, Eye, Lock, Users, Globe, Mail, MapPin } from "lucide-react"
import AnimatedSection from "@/components/animated-section"
import HeroSection from "@/components/hero-section"

export default function PrivacyPolicyPage() {
  const sections = [
    {
      id: "introduction",
      title: "Introduction & Scope",
      icon: Shield,
      content: `BREXE SRL ("us", "we", or "our") operates the https://www.brexe.com website (the "Service"). This Privacy Policy informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data. Our Privacy Policy is managed in full compliance with the General Data Protection Regulation (GDPR) and other applicable privacy laws.`,
    },
    {
      id: "data-collection",
      title: "Information We Collect",
      icon: Database,
      content: `We collect several different types of information for various purposes to provide and improve our Service to you. This includes both information you provide directly and information we collect automatically when you use our Service.`,
      subsections: [
        {
          title: "Personal Data",
          content:
            "When using our Service, especially contact forms and service inquiries, we may collect: Email address, First and last name, Phone number, Company name, Job title, and Business requirements.",
        },
        {
          title: "Usage Data",
          content:
            "We automatically collect information about how you access and use our Service, including: IP address, Browser type and version, Pages visited, Time and date of visits, Time spent on pages, Device identifiers, and Referral sources.",
        },
        {
          title: "Technical Data",
          content:
            "We may collect technical information such as: Cookies and similar technologies, Log files, Device information, and Performance analytics data.",
        },
      ],
    },
    {
      id: "legal-basis",
      title: "Legal Basis for Processing",
      icon: Lock,
      content: `Under GDPR, we process your personal data based on the following legal grounds:`,
      subsections: [
        {
          title: "Contract Performance",
          content: "Processing necessary to provide our services and fulfill our contractual obligations to you.",
        },
        {
          title: "Legitimate Interest",
          content:
            "Processing for our legitimate business interests, such as improving our services, security, and customer support.",
        },
        {
          title: "Consent",
          content: "Processing based on your explicit consent, which you can withdraw at any time.",
        },
        {
          title: "Legal Compliance",
          content: "Processing necessary to comply with legal obligations and regulatory requirements.",
        },
      ],
    },
    {
      id: "data-use",
      title: "How We Use Your Information",
      icon: Eye,
      content: `We use the collected data for the following purposes:`,
      list: [
        "Provide and maintain our Service",
        "Process your inquiries and respond to requests",
        "Send important updates about our Service",
        "Improve and optimize our website and services",
        "Analyze usage patterns and user behavior",
        "Ensure security and prevent fraud",
        "Comply with legal obligations",
        "Provide customer support and assistance",
      ],
    },
    {
      id: "gdpr-rights",
      title: "Your GDPR Rights",
      icon: Users,
      content: `If you are a resident of the European Economic Area (EEA), you have the following data protection rights under GDPR:`,
      list: [
        "Right to Access: Request copies of your personal data",
        "Right to Rectification: Request correction of inaccurate data",
        "Right to Erasure: Request deletion of your personal data",
        "Right to Restrict Processing: Request limitation of processing",
        "Right to Data Portability: Request transfer of your data",
        "Right to Object: Object to processing of your personal data",
        "Right to Withdraw Consent: Withdraw consent at any time",
      ],
    },
    {
      id: "data-security",
      title: "Data Security & Retention",
      icon: Shield,
      content: `We implement appropriate technical and organizational security measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. We retain your personal data only for as long as necessary to fulfill the purposes outlined in this policy or as required by law. Data retention periods vary depending on the type of data and the purpose for which it was collected.`,
    },
    {
      id: "international-transfers",
      title: "International Data Transfers",
      icon: Globe,
      content: `Your information may be transferred to and maintained on computers located outside of your state, province, country, or other governmental jurisdiction where data protection laws may differ. We ensure that any international transfers comply with applicable data protection laws and implement appropriate safeguards to protect your personal data.`,
    },
    {
      id: "policy-updates",
      title: "Policy Updates",
      icon: Database,
      content: `We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date. We recommend reviewing this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.`,
    },
  ]

  return (
    <div className="pt-17">
      <HeroSection
        backgroundImage="https://img.freepik.com/free-photo/cyber-security-concept-digital-art_23-2151637760.jpg?t=st=1752750061~exp=1752753661~hmac=fe9ae7fdaf1bfcdf15bfa2dc0149863b351b936151d8d62f5acf2d56bcdcd812&w=996"
        title="Privacy Policy"
        description="Your privacy is critically important to us. At BREXE, we have a few fundamental principles."
        height="md"
      />

      {/* Introduction Section */}
      <AnimatedSection className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Privacy Protection</h1>
                <p className="text-sm text-gray-500">Last updated: July 17, 2025</p>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed">
              At BREXE SRL, we are committed to protecting your privacy and ensuring the security of your personal
              information. This Privacy Policy explains how we collect, use, and safeguard your data in compliance with
              GDPR and other applicable privacy regulations.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* Privacy Sections */}
      <AnimatedSection className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {sections.map((section, index) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                    <section.icon className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">
                      {index + 1}. {section.title}
                    </h2>
                    <p className="text-gray-600 leading-relaxed mb-4">{section.content}</p>

                    {section.subsections && (
                      <div className="space-y-4">
                        {section.subsections.map((subsection, subIndex) => (
                          <div key={subIndex} className="bg-gray-50 rounded-lg p-4">
                            <h4 className="font-semibold text-gray-900 mb-2">{subsection.title}</h4>
                            <p className="text-gray-600 text-sm leading-relaxed">{subsection.content}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {section.list && (
                      <ul className="space-y-2 mt-4">
                        {section.list.map((item, listIndex) => (
                          <li key={listIndex} className="flex items-start gap-2 text-gray-600">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Contact Section */}
      <AnimatedSection className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 text-white">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Privacy Questions or Concerns?</h2>
                <p className="text-green-100">Contact our Data Protection Officer for assistance.</p>
              </div>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-green-100 mb-6">
                If you have any questions about this Privacy Policy, want to exercise your GDPR rights, or need
                assistance with data protection matters, please contact us using any of the methods below.
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <a
                  href="mailto:info@brexe.com"
                  className="flex items-center gap-3 bg-white/20 rounded-lg p-4 hover:bg-white/30 transition-colors duration-200"
                >
                  <Mail className="w-5 h-5 text-white" />
                  <div>
                    <div className="font-semibold text-white">Email</div>
                    <div className="text-green-100 text-sm">info@brexe.com</div>
                  </div>
                </a>
                <div className="flex items-center gap-3 bg-white/20 rounded-lg p-4">
                  <MapPin className="w-5 h-5 text-white" />
                  <div>
                    <div className="font-semibold text-white">Address</div>
                    <div className="text-green-100 text-sm">
                      Piazza Velasca 3<br />
                      Milano 20122, Italy
                    </div>
                  </div>
                </div>
                <a
                  href="/contact"
                  className="flex items-center gap-3 bg-white/20 rounded-lg p-4 hover:bg-white/30 transition-colors duration-200"
                >
                  <Globe className="w-5 h-5 text-white" />
                  <div>
                    <div className="font-semibold text-white">Contact Form</div>
                    <div className="text-green-100 text-sm">Visit our contact page</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Footer Notice */}
      {/* <AnimatedSection className="py-8 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} BREXE SRL. All rights reserved. This Privacy Policy is compliant with GDPR
              and Italian data protection laws.
            </p>
          </div>
        </div>
      </AnimatedSection> */}
    </div>
  )
}
