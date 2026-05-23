import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import IndustryHero from './components/IndustryHero';
import IndustryCard from './components/IndustryCard';
import CaseStudyPreview from './components/CaseStudyPreview';
import ComplianceSection from './components/ComplianceSection';
import ResourceLibrary from './components/ResourceLibrary';
import BenchmarkTool from './components/BenchmarkTool';
import TestimonialSection from './components/TestimonialSection';
import CTASection from './components/CTASection';

const Industries = () => {
  const industries = [
  {
    id: 1,
    name: "Banking & Financial Services",
    icon: "Building2",
    image: "https://images.unsplash.com/photo-1729224385812-1921bfe079ae",
    imageAlt: "Modern glass banking building exterior with reflective windows showing urban skyline and blue sky with white clouds",
    description: "Transform your financial institution with secure, compliant technology solutions designed for the modern banking landscape. From digital transformation to regulatory compliance, we deliver enterprise-grade systems that enhance customer experience while maintaining the highest security standards.",
    solutions: ["Digital Banking", "Payment Processing", "Risk Management", "Fraud Detection", "Core Banking Systems"],
    compliance: ["SOC 2", "PCI DSS", "GLBA", "FFIEC"],
    stats: {
      clients: "85+",
      projects: "240+",
      satisfaction: "98%"
    }
  },
  {
    id: 2,
    name: "Healthcare & Life Sciences",
    icon: "Heart",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_14c968347-1764642437513.png",
    imageAlt: "Modern hospital corridor with bright white walls, medical equipment, and healthcare professionals in blue scrubs walking through clean sterile environment",
    description: "Revolutionize patient care with HIPAA-compliant healthcare technology solutions. Our expertise spans electronic health records, telemedicine platforms, and medical device integration, ensuring seamless operations while protecting sensitive patient data and improving clinical outcomes.",
    solutions: ["EHR Systems", "Telemedicine", "Medical IoT", "Patient Portals", "Clinical Analytics"],
    compliance: ["HIPAA", "HITECH", "FDA 21 CFR Part 11", "HL7 FHIR"],
    stats: {
      clients: "60+",
      projects: "180+",
      satisfaction: "97%"
    }
  },
  {
    id: 3,
    name: "Manufacturing & Industrial",
    icon: "Factory",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_18bc52f33-1764668468774.png",
    imageAlt: "Industrial manufacturing facility interior showing automated assembly line with robotic arms, conveyor belts, and modern machinery in well-lit production floor",
    description: "Drive Industry 4.0 transformation with smart manufacturing solutions that optimize production, reduce downtime, and enhance supply chain visibility. Our industrial IoT and automation expertise helps manufacturers achieve operational excellence while maintaining rigorous safety and security standards.",
    solutions: ["Smart Factory", "Industrial IoT", "Supply Chain", "Predictive Maintenance", "Quality Control"],
    compliance: ["ISO 27001", "NIST CSF", "IEC 62443", "CMMC"],
    stats: {
      clients: "55+",
      projects: "165+",
      satisfaction: "99%"
    }
  }];


  const caseStudies = [
  {
    id: 1,
    industry: "Banking",
    client: "First National Bank",
    clientLogo: "https://via.placeholder.com/120x40/1E40AF/FFFFFF?text=FNB",
    clientLogoAlt: "First National Bank logo with blue background and white text showing FNB initials in modern sans-serif font",
    title: "Digital Banking Transformation Delivers 40% Cost Reduction",
    description: "Complete modernization of core banking systems with cloud migration, enabling real-time processing and enhanced customer experience while achieving significant operational savings.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b1371d15-1764653520938.png",
    imageAlt: "Business professional using tablet device showing banking dashboard with financial charts and graphs in modern office setting with natural lighting",
    results: [
    { value: "40%", metric: "Cost Savings" },
    { value: "99.9%", metric: "Uptime" },
    { value: "3x", metric: "Faster Processing" }],

    duration: "8 months"
  },
  {
    id: 2,
    industry: "Healthcare",
    client: "Metropolitan Health",
    clientLogo: "https://via.placeholder.com/120x40/059669/FFFFFF?text=MHS",
    clientLogoAlt: "Metropolitan Health System logo with green background and white text showing MHS initials with medical cross symbol",
    title: "HIPAA-Compliant EHR Implementation Improves Patient Care",
    description: "Seamless electronic health record system deployment across 12 facilities, enhancing clinical workflows and patient data accessibility while maintaining strict compliance standards.",
    image: "https://images.unsplash.com/photo-1666214280577-5f90bc36be92",
    imageAlt: "Healthcare professional in white coat reviewing patient records on computer screen in modern medical office with medical equipment visible in background",
    results: [
    { value: "60%", metric: "Faster Access" },
    { value: "95%", metric: "User Satisfaction" },
    { value: "Zero", metric: "Compliance Issues" }],

    duration: "10 months"
  },
  {
    id: 3,
    industry: "Manufacturing",
    client: "Advanced Manufacturing",
    clientLogo: "https://via.placeholder.com/120x40/D97706/FFFFFF?text=AMC",
    clientLogoAlt: "Advanced Manufacturing Corp logo with orange background and white text showing AMC initials with gear icon",
    title: "Smart Factory Implementation Achieves 35% Efficiency Gain",
    description: "Industry 4.0 transformation with IoT sensor deployment, predictive maintenance systems, and real-time production monitoring across three manufacturing facilities.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_12d9a9ad9-1764648544588.png",
    imageAlt: "Modern smart factory floor with automated robotic systems, digital displays showing production metrics, and workers monitoring operations from control stations",
    results: [
    { value: "35%", metric: "Efficiency" },
    { value: "50%", metric: "Less Downtime" },
    { value: "$2.4M", metric: "Annual Savings" }],

    duration: "12 months"
  }];


  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="main-content">
        <IndustryHero />

        <section className="py-16 lg:py-24 bg-background">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Industry-Specific Expertise
              </h2>
              <p className="text-lg text-muted-foreground">
                Tailored technology solutions designed for the unique challenges and regulatory requirements of your industry.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {industries?.map((industry) =>
              <IndustryCard key={industry?.id} industry={industry} />
              )}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
                <span>Featured Success Stories</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Real Results from Real Clients
              </h2>
              <p className="text-lg text-muted-foreground">
                Discover how organizations across industries have achieved measurable success with Vigno's technology solutions.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {caseStudies?.map((caseStudy) =>
              <CaseStudyPreview key={caseStudy?.id} caseStudy={caseStudy} />
              )}
            </div>
          </div>
        </section>

        <ComplianceSection />
        <ResourceLibrary />
        <BenchmarkTool />
        <TestimonialSection />
        <CTASection />
      </main>
      <Footer />
    </div>);

};

export default Industries;