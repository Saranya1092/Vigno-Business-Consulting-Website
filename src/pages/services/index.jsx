import React, { useState, useMemo } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ServiceHero from './components/ServiceHero';
import ServiceFilter from './components/ServiceFilter';
import ServiceCard from './components/ServiceCard';
import ServiceModal from './components/ServiceModal';
import ROICalculator from './components/ROICalculator';
import ImplementationTimeline from './components/ImplementationTimeline';
import TechnologyStack from './components/TechnologyStack';
import CTASection from './components/CTASection';

const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedIndustry, setSelectedIndustry] = useState("All");
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      id: 1,
      title: "Cloud Migration & Management",
      category: "Cloud Solutions",
      icon: "Cloud",
      description: "Seamlessly migrate your infrastructure to the cloud with our comprehensive migration services. We ensure zero downtime, enhanced security, and optimized performance throughout the transition process.",
      features: [
        "Multi-cloud architecture design",
        "Automated migration tools",
        "Cost optimization strategies",
        "24/7 cloud monitoring",
        "Disaster recovery planning",
        "Performance optimization"
      ],
      benefits: [
        "Reduce infrastructure costs by up to 40%",
        "Improve system scalability and flexibility",
        "Enhanced data security and compliance",
        "Faster deployment of new applications",
        "Improved business continuity"
      ],
      technologies: ["AWS", "Azure", "Google Cloud", "Kubernetes", "Docker", "Terraform"],
      implementationTime: "8-12 weeks",
      roiTimeline: "6-9 months",
      teamSize: "5-8 specialists",
      industries: ["Banking", "Healthcare", "Manufacturing", "Retail"]
    },
    {
      id: 2,
      title: "Cybersecurity Solutions",
      category: "Security",
      icon: "Shield",
      description: "Protect your organization from evolving cyber threats with our comprehensive security solutions. We implement multi-layered defense strategies to safeguard your critical assets and ensure regulatory compliance.",
      features: [
        "Threat detection and response",
        "Security audit and assessment",
        "Penetration testing",
        "Identity and access management",
        "Security awareness training",
        "Compliance management"
      ],
      benefits: [
        "Reduce security incidents by 75%",
        "Achieve regulatory compliance",
        "Protect sensitive customer data",
        "Minimize financial and reputational risks",
        "Improve incident response time"
      ],
      technologies: ["Palo Alto", "Fortinet", "CrowdStrike", "Splunk", "Okta", "Cisco"],
      implementationTime: "6-10 weeks",
      roiTimeline: "3-6 months",
      teamSize: "4-6 specialists",
      industries: ["Banking", "Healthcare", "Government", "Retail"]
    },
    {
      id: 3,
      title: "Data Analytics & Business Intelligence",
      category: "Analytics",
      icon: "BarChart3",
      description: "Transform raw data into actionable insights with our advanced analytics solutions. We help you make data-driven decisions that drive business growth and competitive advantage.",
      features: [
        "Real-time data visualization",
        "Predictive analytics",
        "Custom dashboard development",
        "Data warehouse design",
        "Machine learning integration",
        "Self-service analytics"
      ],
      benefits: [
        "Improve decision-making speed by 60%",
        "Identify new revenue opportunities",
        "Optimize operational efficiency",
        "Enhance customer experience",
        "Reduce operational costs"
      ],
      technologies: ["Snowflake", "Tableau", "Power BI", "Python", "R", "Apache Spark"],
      implementationTime: "10-14 weeks",
      roiTimeline: "9-12 months",
      teamSize: "6-10 specialists",
      industries: ["Banking", "Retail", "Manufacturing", "Healthcare"]
    },
    {
      id: 4,
      title: "Digital Transformation Consulting",
      category: "Consulting",
      icon: "Lightbulb",
      description: "Navigate your digital transformation journey with strategic guidance from our experienced consultants. We help you reimagine business processes and leverage technology for competitive advantage.",
      features: [
        "Digital strategy development",
        "Process automation",
        "Change management",
        "Technology roadmap",
        "Innovation workshops",
        "Executive coaching"
      ],
      benefits: [
        "Accelerate time-to-market by 50%",
        "Improve customer satisfaction scores",
        "Increase operational efficiency",
        "Drive innovation culture",
        "Enhance competitive positioning"
      ],
      technologies: ["Agile", "Design Thinking", "Lean", "DevOps", "AI/ML", "IoT"],
      implementationTime: "12-16 weeks",
      roiTimeline: "12-18 months",
      teamSize: "3-5 consultants",
      industries: ["Banking", "Healthcare", "Manufacturing", "Retail"]
    },
    {
      id: 5,
      title: "Enterprise Application Development",
      category: "Development",
      icon: "Code",
      description: "Build scalable, secure enterprise applications tailored to your business needs. Our development team delivers high-quality solutions using modern technologies and agile methodologies.",
      features: [
        "Custom software development",
        "API integration",
        "Mobile app development",
        "Legacy system modernization",
        "Microservices architecture",
        "Continuous integration/deployment"
      ],
      benefits: [
        "Streamline business operations",
        "Improve user productivity by 45%",
        "Reduce maintenance costs",
        "Enable rapid feature deployment",
        "Enhance system reliability"
      ],
      technologies: ["React", "Node.js", ".NET", "Java", "Python", "MongoDB"],
      implementationTime: "14-20 weeks",
      roiTimeline: "12-15 months",
      teamSize: "8-12 developers",
      industries: ["Banking", "Healthcare", "Retail", "Manufacturing"]
    },
    {
      id: 6,
      title: "Infrastructure Modernization",
      category: "Infrastructure",
      icon: "Server",
      description: "Modernize your IT infrastructure to support digital initiatives and improve operational efficiency. We help you transition from legacy systems to modern, scalable architectures.",
      features: [
        "Infrastructure assessment",
        "Network optimization",
        "Server virtualization",
        "Storage solutions",
        "Backup and recovery",
        "Performance monitoring"
      ],
      benefits: [
        "Reduce infrastructure costs by 35%",
        "Improve system uptime to 99.9%",
        "Enhance disaster recovery capabilities",
        "Increase IT team productivity",
        "Support business growth"
      ],
      technologies: ["VMware", "Hyper-V", "Cisco", "NetApp", "Veeam", "Zabbix"],
      implementationTime: "10-14 weeks",
      roiTimeline: "8-12 months",
      teamSize: "5-7 engineers",
      industries: ["Banking", "Healthcare", "Manufacturing", "Government"]
    },
    {
      id: 7,
      title: "AI & Machine Learning Solutions",
      category: "AI/ML",
      icon: "Brain",
      description: "Leverage artificial intelligence and machine learning to automate processes, gain insights, and create innovative solutions. Our AI experts help you harness the power of intelligent automation.",
      features: [
        "Natural language processing",
        "Computer vision",
        "Predictive modeling",
        "Recommendation engines",
        "Chatbot development",
        "Anomaly detection"
      ],
      benefits: [
        "Automate repetitive tasks by 70%",
        "Improve prediction accuracy",
        "Enhance customer personalization",
        "Reduce operational costs",
        "Drive innovation"
      ],
      technologies: ["TensorFlow", "PyTorch", "Scikit-learn", "OpenAI", "Hugging Face", "MLflow"],
      implementationTime: "12-18 weeks",
      roiTimeline: "10-14 months",
      teamSize: "4-8 data scientists",
      industries: ["Banking", "Healthcare", "Retail", "Manufacturing"]
    },
    {
      id: 8,
      title: "DevOps & Automation",
      category: "DevOps",
      icon: "GitBranch",
      description: "Accelerate software delivery and improve collaboration with our DevOps solutions. We implement automation, continuous integration, and deployment pipelines to enhance your development lifecycle.",
      features: [
        "CI/CD pipeline setup",
        "Infrastructure as code",
        "Container orchestration",
        "Automated testing",
        "Release management",
        "Monitoring and logging"
      ],
      benefits: [
        "Reduce deployment time by 80%",
        "Improve code quality",
        "Increase deployment frequency",
        "Minimize production incidents",
        "Enhance team collaboration"
      ],
      technologies: ["Jenkins", "GitLab", "Docker", "Kubernetes", "Ansible", "Prometheus"],
      implementationTime: "8-12 weeks",
      roiTimeline: "6-9 months",
      teamSize: "4-6 engineers",
      industries: ["Banking", "Healthcare", "Retail", "Technology"]
    }
  ];

  const categories = [...new Set(services.map(s => s.category))];
  const industries = ["Banking", "Healthcare", "Manufacturing", "Retail", "Government", "Technology"];

  const filteredServices = useMemo(() => {
    return services?.filter(service => {
      const categoryMatch = selectedCategory === "All" || service?.category === selectedCategory;
      const industryMatch = selectedIndustry === "All" || service?.industries?.includes(selectedIndustry);
      return categoryMatch && industryMatch;
    });
  }, [selectedCategory, selectedIndustry, services]);

  const handleLearnMore = (service) => {
    setSelectedService(service);
  };

  const handleCloseModal = () => {
    setSelectedService(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="main-content">
        <ServiceHero />
        
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <ServiceFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              industries={industries}
              selectedIndustry={selectedIndustry}
              onIndustryChange={setSelectedIndustry}
            />
            
            <div className="mb-6 flex items-center justify-between">
              <p className="text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{filteredServices?.length}</span> services
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices?.map((service) => (
                <ServiceCard
                  key={service?.id}
                  service={service}
                  onLearnMore={handleLearnMore}
                />
              ))}
            </div>
            
            {filteredServices?.length === 0 && (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground">No services found matching your criteria.</p>
                <button
                  onClick={() => {
                    setSelectedCategory("All");
                    setSelectedIndustry("All");
                  }}
                  className="mt-4 px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </section>
        
        <ROICalculator />
        <ImplementationTimeline />
        <TechnologyStack />
        <CTASection />
      </main>
      <Footer />
      {selectedService && (
        <ServiceModal service={selectedService} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default Services;