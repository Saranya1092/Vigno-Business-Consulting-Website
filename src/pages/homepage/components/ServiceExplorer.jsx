import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ServiceExplorer = () => {
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [expandedService, setExpandedService] = useState(null);

  const industries = [
    { id: 'all', name: 'All Industries', icon: 'Globe' },
    { id: 'banking', name: 'Banking & Finance', icon: 'Building2' },
    { id: 'healthcare', name: 'Healthcare', icon: 'Heart' },
    { id: 'manufacturing', name: 'Manufacturing', icon: 'Factory' }
  ];

  const services = [
    {
      id: 1,
      title: "Cloud Migration & Optimization",
      description: "Seamlessly transition to cloud infrastructure with zero downtime",
      industries: ['all', 'banking', 'healthcare', 'manufacturing'],
      icon: "Cloud",
      benefits: [
        "40% reduction in infrastructure costs",
        "99.9% uptime guarantee",
        "Automated scaling and optimization"
      ],
      timeline: "8-12 weeks implementation",
      roi: "ROI within 6 months"
    },
    {
      id: 2,
      title: "Cybersecurity Solutions",
      description: "Enterprise-grade security protecting your critical assets",
      industries: ['all', 'banking', 'healthcare'],
      icon: "Shield",
      benefits: [
        "24/7 threat monitoring and response",
        "Zero-trust architecture implementation",
        "Compliance with industry regulations"
      ],
      timeline: "4-6 weeks deployment",
      roi: "Prevent $2M+ in potential breaches"
    },
    {
      id: 3,
      title: "Data Analytics & AI",
      description: "Transform data into actionable business intelligence",
      industries: ['all', 'banking', 'manufacturing'],
      icon: "BarChart3",
      benefits: [
        "Real-time business insights",
        "Predictive analytics capabilities",
        "Custom AI model development"
      ],
      timeline: "10-14 weeks implementation",
      roi: "35% improvement in decision-making speed"
    },
    {
      id: 4,
      title: "Digital Transformation",
      description: "End-to-end modernization of legacy systems",
      industries: ['all', 'healthcare', 'manufacturing'],
      icon: "Zap",
      benefits: [
        "Legacy system modernization",
        "Process automation integration",
        "Change management support"
      ],
      timeline: "12-16 weeks rollout",
      roi: "50% operational efficiency gain"
    },
    {
      id: 5,
      title: "IoT & Smart Solutions",
      description: "Connect and optimize your physical operations",
      industries: ['all', 'manufacturing'],
      icon: "Cpu",
      benefits: [
        "Real-time equipment monitoring",
        "Predictive maintenance alerts",
        "Energy consumption optimization"
      ],
      timeline: "6-10 weeks deployment",
      roi: "30% reduction in downtime"
    },
    {
      id: 6,
      title: "Compliance & Governance",
      description: "Ensure regulatory compliance across all operations",
      industries: ['all', 'banking', 'healthcare'],
      icon: "FileCheck",
      benefits: [
        "Automated compliance reporting",
        "Risk assessment frameworks",
        "Audit trail management"
      ],
      timeline: "4-8 weeks setup",
      roi: "Avoid $5M+ in penalties"
    }
  ];

  const filteredServices = services?.filter(service => 
    service?.industries?.includes(selectedIndustry)
  );

  const toggleService = (serviceId) => {
    setExpandedService(expandedService === serviceId ? null : serviceId);
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Explore Our Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover tailored technology solutions designed for your industry
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {industries?.map((industry) => (
            <button
              key={industry?.id}
              onClick={() => setSelectedIndustry(industry?.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                selectedIndustry === industry?.id
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-card text-foreground border border-border hover:border-primary/50'
              }`}
            >
              <Icon 
                name={industry?.icon} 
                size={20} 
                color={selectedIndustry === industry?.id ? 'currentColor' : 'var(--color-muted-foreground)'} 
              />
              <span>{industry?.name}</span>
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices?.map((service) => (
            <div
              key={service?.id}
              className="bg-card rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-xl overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center justify-center w-14 h-14 rounded-lg bg-primary/10 mb-4">
                  <Icon name={service?.icon} size={28} color="var(--color-primary)" />
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service?.title}
                </h3>
                
                <p className="text-muted-foreground mb-4">
                  {service?.description}
                </p>

                <button
                  onClick={() => toggleService(service?.id)}
                  className="flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
                >
                  <span>{expandedService === service?.id ? 'Show Less' : 'Learn More'}</span>
                  <Icon 
                    name={expandedService === service?.id ? 'ChevronUp' : 'ChevronDown'} 
                    size={20} 
                  />
                </button>
              </div>

              {expandedService === service?.id && (
                <div className="px-6 pb-6 space-y-4 border-t border-border pt-4 animate-fade-in">
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-2">Key Benefits:</p>
                    <ul className="space-y-2">
                      {service?.benefits?.map((benefit, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <Icon name="Check" size={16} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Icon name="Clock" size={16} color="var(--color-muted-foreground)" />
                      <span className="text-muted-foreground">{service?.timeline}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 p-3 bg-success/10 rounded-lg">
                    <Icon name="TrendingUp" size={20} color="var(--color-success)" />
                    <span className="text-sm font-medium text-success">{service?.roi}</span>
                  </div>

                  <Button variant="outline" fullWidth iconName="ArrowRight" iconPosition="right">
                    Request Demo
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="default" size="lg" iconName="Calendar" iconPosition="left">
            Schedule Free Consultation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServiceExplorer;