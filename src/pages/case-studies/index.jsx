import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import HeroSection from './components/HeroSection';
import FilterSection from './components/FilterSection';
import CaseStudyCard from './components/CaseStudyCard';
import VideoTestimonialSection from './components/VideoTestimonialSection';
import ROICalculator from './components/ROICalculator';
import IndustryRecognition from './components/IndustryRecognition';
import PeerConnectionSection from './components/PeerConnectionSection';
import CTASection from './components/CTASection';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';



const CaseStudies = () => {
  const [filters, setFilters] = useState({
    industry: 'all',
    solution: 'all',
    impact: 'all'
  });

  const caseStudies = [
  {
    id: 1,
    title: "Digital Banking Transformation Reduces Costs by 45%",
    clientName: "First National Bank",
    clientLogo: "https://img.rocket.new/generatedImages/rocket_gen_img_19498b2b9-1764746722675.png",
    clientLogoAlt: "First National Bank logo in navy blue and gold colors with traditional banking shield emblem",
    industry: "Banking",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_169b73ffb-1764669848355.png",
    imageAlt: "Modern banking office interior with glass walls, digital screens displaying financial data, and professional staff working at sleek desks",
    description: "Complete digital transformation of legacy banking systems, implementing cloud-native architecture and AI-powered customer service. The project included migration of 200+ applications, modernization of core banking systems, and implementation of advanced cybersecurity measures.",
    solutions: ["Digital Transformation", "Cloud Migration", "AI Integration"],
    metrics: [
    { value: "45%", label: "Cost Reduction" },
    { value: "62%", label: "Customer Satisfaction" },
    { value: "99.9%", label: "System Uptime" }],

    featured: true,
    timeline: "18 months",
    investment: "$8.5M",
    roi: "287%"
  },
  {
    id: 2,
    title: "Healthcare Cloud Migration Improves Patient Care",
    clientName: "HealthCare Plus",
    clientLogo: "https://img.rocket.new/generatedImages/rocket_gen_img_143bfe4a9-1764676012865.png",
    clientLogoAlt: "HealthCare Plus logo with medical cross symbol in teal and white colors representing healthcare services",
    industry: "Healthcare",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1a7cf43e4-1764670836798.png",
    imageAlt: "Modern hospital corridor with medical staff in white coats, digital patient monitoring systems, and bright natural lighting from large windows",
    description: "Comprehensive cloud migration project ensuring HIPAA compliance while improving system performance. Implemented electronic health records system, telemedicine platform, and advanced data analytics for patient care optimization.",
    solutions: ["Cloud Migration", "HIPAA Compliance", "Data Analytics"],
    metrics: [
    { value: "38%", label: "Productivity Gain" },
    { value: "100%", label: "HIPAA Compliant" },
    { value: "3 months", label: "Ahead of Schedule" }],

    featured: false,
    timeline: "12 months",
    investment: "$6.2M",
    roi: "245%"
  },
  {
    id: 3,
    title: "IoT Implementation Transforms Manufacturing Floor",
    clientName: "TechManufacturing Inc",
    clientLogo: "https://img.rocket.new/generatedImages/rocket_gen_img_1cc6042fd-1764661553303.png",
    clientLogoAlt: "TechManufacturing Inc logo with industrial gear icon in metallic gray and orange colors",
    industry: "Manufacturing",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1836d87bc-1764648555662.png",
    imageAlt: "Advanced manufacturing facility with robotic arms, automated assembly lines, IoT sensors, and workers monitoring digital control panels",
    description: "Implementation of IoT sensors and predictive maintenance systems across manufacturing operations. Integrated real-time monitoring, automated quality control, and supply chain optimization through advanced analytics.",
    solutions: ["IoT Implementation", "Predictive Maintenance", "Supply Chain"],
    metrics: [
    { value: "52%", label: "Downtime Reduction" },
    { value: "67%", label: "Maintenance Accuracy" },
    { value: "$8.2M", label: "Annual Savings" }],

    featured: true,
    timeline: "15 months",
    investment: "$5.8M",
    roi: "312%"
  },
  {
    id: 4,
    title: "Cybersecurity Overhaul Prevents Data Breaches",
    clientName: "SecureRetail Corp",
    clientLogo: "https://img.rocket.new/generatedImages/rocket_gen_img_12d3e3294-1764674640729.png",
    clientLogoAlt: "SecureRetail Corp logo with shopping cart and shield icon in blue and green colors",
    industry: "Retail",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f3787661-1764669639800.png",
    imageAlt: "Retail cybersecurity operations center with multiple monitors displaying security dashboards, threat detection systems, and analysts working at computer stations",
    description: "Complete cybersecurity infrastructure redesign including zero-trust architecture, advanced threat detection, and employee security training programs. Implemented multi-layer security protocols and 24/7 monitoring systems.",
    solutions: ["Cybersecurity", "Zero-Trust Architecture", "Security Training"],
    metrics: [
    { value: "0", label: "Security Breaches" },
    { value: "85%", label: "Threat Detection" },
    { value: "100%", label: "Compliance Rate" }],

    featured: false,
    timeline: "10 months",
    investment: "$4.5M",
    roi: "198%"
  },
  {
    id: 5,
    title: "Data Analytics Platform Drives Business Intelligence",
    clientName: "Global Finance Group",
    clientLogo: "https://img.rocket.new/generatedImages/rocket_gen_img_129f28472-1764661556113.png",
    clientLogoAlt: "Global Finance Group logo with globe and graph icon in navy blue and gold colors",
    industry: "Banking",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_13913910e-1764639852428.png",
    imageAlt: "Financial analytics dashboard on large screens showing real-time market data, charts, graphs, and business intelligence metrics in modern office",
    description: "Development and implementation of enterprise-wide data analytics platform with real-time reporting, predictive modeling, and automated insights generation. Integrated multiple data sources for comprehensive business intelligence.",
    solutions: ["Data Analytics", "Business Intelligence", "Predictive Modeling"],
    metrics: [
    { value: "73%", label: "Decision Speed" },
    { value: "$12M", label: "Revenue Increase" },
    { value: "95%", label: "Data Accuracy" }],

    featured: false,
    timeline: "14 months",
    investment: "$7.3M",
    roi: "264%"
  },
  {
    id: 6,
    title: "Telemedicine Platform Expands Healthcare Access",
    clientName: "Regional Medical Network",
    clientLogo: "https://img.rocket.new/generatedImages/rocket_gen_img_146fd9d8f-1764670824732.png",
    clientLogoAlt: "Regional Medical Network logo with medical cross and connectivity icon in teal and white colors",
    industry: "Healthcare",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_103bdba79-1764676806374.png",
    imageAlt: "Doctor conducting telemedicine consultation on laptop with patient visible on screen, modern medical office with digital health monitoring equipment",
    description: "Built comprehensive telemedicine platform enabling remote consultations, digital prescriptions, and integrated patient monitoring. Implemented secure video conferencing, electronic health records integration, and mobile app for patients.",
    solutions: ["Telemedicine", "Mobile App", "EHR Integration"],
    metrics: [
    { value: "250%", label: "Patient Reach" },
    { value: "92%", label: "Patient Satisfaction" },
    { value: "40%", label: "Cost Savings" }],

    featured: true,
    timeline: "11 months",
    investment: "$5.2M",
    roi: "278%"
  }];


  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => ({ ...prev, [filterType]: value }));
  };

  const handleClearFilters = () => {
    setFilters({
      industry: 'all',
      solution: 'all',
      impact: 'all'
    });
  };

  const handleViewDetails = (caseStudy) => {
    console.log('View case study:', caseStudy);
  };

  const filteredCaseStudies = caseStudies?.filter((study) => {
    if (filters?.industry !== 'all' && study?.industry?.toLowerCase() !== filters?.industry) {
      return false;
    }
    if (filters?.solution !== 'all' && !study?.solutions?.some((sol) =>
    sol?.toLowerCase()?.includes(filters?.solution?.replace('-', ' '))
    )) {
      return false;
    }
    return true;
  });

  return (
    <>
      <Helmet>
        <title>Case Studies - Vigno | Real Success Stories & Measurable Impact</title>
        <meta
          name="description"
          content="Discover how leading organizations across banking, healthcare, and manufacturing have transformed their operations through strategic technology partnerships with Vigno. View detailed case studies with quantified results." />

        <meta name="keywords" content="IT case studies, digital transformation success stories, technology implementation results, enterprise IT solutions, client testimonials" />
      </Helmet>
      <Header />
      <main className="main-content">
        <HeroSection />
        
        <FilterSection
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters} />


        <section className="py-16 lg:py-24 bg-background">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Featured Case Studies
              </h2>
              <p className="text-lg text-muted-foreground">
                {filteredCaseStudies?.length} {filteredCaseStudies?.length === 1 ? 'result' : 'results'} found
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCaseStudies?.map((caseStudy) =>
              <CaseStudyCard
                key={caseStudy?.id}
                caseStudy={caseStudy}
                onViewDetails={handleViewDetails} />

              )}
            </div>

            {filteredCaseStudies?.length === 0 &&
            <div className="text-center py-16">
                <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Icon name="Search" size={40} color="var(--color-muted-foreground)" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">No Results Found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters to see more case studies
                </p>
                <Button variant="outline" onClick={handleClearFilters}>
                  Clear All Filters
                </Button>
              </div>
            }
          </div>
        </section>

        <VideoTestimonialSection />
        
        <ROICalculator />
        
        <IndustryRecognition />
        
        <PeerConnectionSection />
        
        <CTASection />
      </main>
      <Footer />
    </>);

};

export default CaseStudies;