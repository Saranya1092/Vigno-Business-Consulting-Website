import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ResourceLibrary = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Resources', icon: 'Library' },
    { id: 'whitepapers', label: 'Whitepapers', icon: 'FileText' },
    { id: 'guides', label: 'Best Practices', icon: 'BookOpen' },
    { id: 'checklists', label: 'Compliance Checklists', icon: 'CheckSquare' },
    { id: 'webinars', label: 'Webinars', icon: 'Video' }
  ];

  const resources = [
    {
      id: 1,
      category: 'whitepapers',
      industry: 'Banking',
      title: "Digital Banking Transformation: A Complete Guide for Financial Institutions",
      description: "Comprehensive analysis of digital transformation strategies, implementation roadmaps, and success metrics for modern banking operations.",
      downloadCount: "2,847",
      pages: 42,
      publishDate: "November 2024",
      icon: "Building2"
    },
    {
      id: 2,
      category: 'guides',
      industry: 'Healthcare',
      title: "HIPAA Compliance Best Practices for Healthcare Technology Systems",
      description: "Step-by-step guide to implementing and maintaining HIPAA-compliant technology infrastructure with real-world case studies.",
      downloadCount: "1,923",
      pages: 28,
      publishDate: "October 2024",
      icon: "Heart"
    },
    {
      id: 3,
      category: 'checklists',
      industry: 'Manufacturing',
      title: "Industrial IoT Security Compliance Checklist",
      description: "Complete security assessment framework for manufacturing IoT implementations covering IEC 62443 and NIST standards.",
      downloadCount: "1,456",
      pages: 15,
      publishDate: "December 2024",
      icon: "Factory"
    },
    {
      id: 4,
      category: 'webinars',
      industry: 'Banking',
      title: "Cloud Migration Strategies for Financial Services",
      description: "Expert panel discussion on secure cloud adoption, regulatory considerations, and implementation best practices for banks.",
      downloadCount: "3,214",
      pages: 0,
      publishDate: "November 2024",
      icon: "Cloud"
    },
    {
      id: 5,
      category: 'whitepapers',
      industry: 'Healthcare',
      title: "AI in Healthcare: Opportunities and Regulatory Considerations",
      description: "Exploration of artificial intelligence applications in healthcare with focus on FDA compliance and patient data protection.",
      downloadCount: "2,156",
      pages: 38,
      publishDate: "December 2024",
      icon: "Brain"
    },
    {
      id: 6,
      category: 'guides',
      industry: 'Manufacturing',
      title: "Smart Factory Implementation: From Planning to Production",
      description: "Practical guide to Industry 4.0 transformation with technology selection, integration strategies, and ROI optimization.",
      downloadCount: "1,789",
      pages: 34,
      publishDate: "October 2024",
      icon: "Cpu"
    }
  ];

  const filteredResources = activeCategory === 'all' 
    ? resources 
    : resources?.filter(r => r?.category === activeCategory);

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-accent/10 text-accent text-sm font-medium">
            <Icon name="Library" size={16} />
            <span>Knowledge Center</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Industry-Specific Resource Library
          </h2>
          <p className="text-lg text-muted-foreground">
            Access comprehensive guides, whitepapers, and compliance resources tailored to your industry's unique challenges and requirements.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setActiveCategory(category?.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                activeCategory === category?.id
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'bg-card text-foreground border border-border hover:bg-muted'
              }`}
            >
              <Icon name={category?.icon} size={18} />
              <span>{category?.label}</span>
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources?.map((resource) => (
            <div key={resource?.id} className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Icon name={resource?.icon} size={24} color="var(--color-primary)" />
                </div>
                <span className="px-3 py-1 bg-muted rounded-full text-xs font-medium text-foreground">
                  {resource?.industry}
                </span>
              </div>

              <h3 className="text-lg font-bold text-foreground mb-3 line-clamp-2">
                {resource?.title}
              </h3>

              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                {resource?.description}
              </p>

              <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Icon name="Download" size={14} />
                  <span>{resource?.downloadCount}</span>
                </div>
                {resource?.pages > 0 && (
                  <div className="flex items-center gap-1">
                    <Icon name="FileText" size={14} />
                    <span>{resource?.pages} pages</span>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <Icon name="Calendar" size={14} />
                  <span>{resource?.publishDate}</span>
                </div>
              </div>

              <Button
                variant="outline"
                fullWidth
                iconName="Download"
                iconPosition="left"
              >
                Download Resource
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button
            variant="default"
            iconName="ArrowRight"
            iconPosition="right"
          >
            View Complete Resource Library
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ResourceLibrary;