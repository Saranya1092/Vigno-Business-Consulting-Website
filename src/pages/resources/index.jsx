import React, { useState, useMemo } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ResourceCard from './components/ResourceCard';
import FilterSection from './components/FilterSection';
import FeaturedResource from './components/FeaturedResource';
import InteractiveTool from './components/InteractiveTool';
import CertificationCard from './components/CertificationCard';
import NewsletterSignup from './components/NewsletterSignup';
import UpcomingWebinar from './components/UpcomingWebinar';

const Resources = () => {
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    type: 'all',
    industry: 'all'
  });

  const [activeTab, setActiveTab] = useState('all');

  const featuredResource = {
    title: "Enterprise Digital Transformation Roadmap 2025",
    description: "Comprehensive guide to navigating digital transformation in enterprise environments. Learn proven strategies, implementation frameworks, and best practices from successful Fortune 500 transformations.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_19a863b67-1764664295014.png",
    imageAlt: "Modern office workspace with multiple computer screens displaying data analytics dashboards and digital transformation metrics",
    type: "whitepaper",
    category: "Digital Transformation",
    publishDate: "December 2024",
    readTime: "45 min read",
    downloads: "12,847",
    isNew: true
  };

  const resources = [
  {
    id: 1,
    title: "Cloud Migration Strategy Guide",
    description: "Step-by-step framework for successful cloud migration. Covers assessment, planning, execution, and optimization phases with real-world examples from healthcare and financial sectors.",
    type: "guide",
    category: "Cloud Solutions",
    industry: "all",
    readTime: "30 min",
    downloads: "8,234",
    isNew: true
  },
  {
    id: 2,
    title: "Cybersecurity Compliance Checklist 2025",
    description: "Comprehensive compliance guide covering GDPR, HIPAA, SOC 2, and ISO 27001 requirements. Includes implementation templates and audit preparation strategies.",
    type: "whitepaper",
    category: "Cybersecurity",
    industry: "financial",
    readTime: "25 min",
    downloads: "15,892",
    isNew: false
  },
  {
    id: 3,
    title: "Manufacturing Digital Twin Implementation",
    description: "Case study examining digital twin deployment in automotive manufacturing. Demonstrates 34% efficiency improvement and $2.3M annual cost savings.",
    type: "case_study",
    category: "Digital Transformation",
    industry: "manufacturing",
    readTime: "20 min",
    downloads: "6,421",
    isNew: false
  },
  {
    id: 4,
    title: "AI-Powered Data Analytics Workshop",
    description: "Recorded webinar covering machine learning implementation for business intelligence. Features live demonstrations and Q&A with data science experts.",
    type: "webinar",
    category: "Data Analytics",
    industry: "all",
    readTime: "90 min",
    downloads: "11,567",
    isNew: true
  },
  {
    id: 5,
    title: "Healthcare Data Privacy Best Practices",
    description: "Essential guide for healthcare organizations managing patient data. Covers HIPAA compliance, encryption standards, and breach prevention strategies.",
    type: "guide",
    category: "Cybersecurity",
    industry: "healthcare",
    readTime: "35 min",
    downloads: "9,876",
    isNew: false
  },
  {
    id: 6,
    title: "Retail Omnichannel Integration Framework",
    description: "Strategic framework for unified customer experience across digital and physical channels. Includes implementation roadmap and technology stack recommendations.",
    type: "whitepaper",
    category: "Digital Transformation",
    industry: "retail",
    readTime: "40 min",
    downloads: "7,234",
    isNew: true
  }];


  const interactiveTools = [
  {
    id: 1,
    title: "ROI Calculator",
    description: "Calculate potential return on investment for technology initiatives",
    icon: "Calculator"
  },
  {
    id: 2,
    title: "Cloud Cost Estimator",
    description: "Estimate cloud infrastructure costs for your organization",
    icon: "DollarSign"
  }];


  const certifications = [
  {
    id: 1,
    title: "Cloud Architecture Professional",
    provider: "Vigno Academy",
    description: "Master cloud infrastructure design, deployment, and optimization strategies for enterprise environments.",
    level: "Advanced",
    duration: "12 weeks",
    enrolled: "2,847",
    rating: "4.8",
    reviews: "1,234"
  },
  {
    id: 2,
    title: "Cybersecurity Fundamentals",
    provider: "Vigno Academy",
    description: "Comprehensive introduction to cybersecurity principles, threat detection, and incident response protocols.",
    level: "Beginner",
    duration: "8 weeks",
    enrolled: "5,621",
    rating: "4.9",
    reviews: "2,156"
  },
  {
    id: 3,
    title: "Data Analytics & Business Intelligence",
    provider: "Vigno Academy",
    description: "Learn advanced analytics techniques, data visualization, and business intelligence tool implementation.",
    level: "Intermediate",
    duration: "10 weeks",
    enrolled: "3,892",
    rating: "4.7",
    reviews: "987"
  }];


  const upcomingWebinars = [
  {
    id: 1,
    title: "AI in Financial Services: Opportunities and Challenges",
    description: "Explore practical AI applications in banking, risk management, and customer service with industry experts.",
    date: "December 15, 2024",
    time: "2:00 PM EST",
    speaker: "Dr. Sarah Chen",
    speakerTitle: "Chief AI Officer, Vigno",
    speakerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1839f83d3-1763293825256.png",
    speakerImageAlt: "Professional headshot of Asian woman with shoulder-length black hair wearing navy blazer",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c5b98df7-1764882794727.png",
    imageAlt: "Modern conference room with large screen displaying AI and financial data visualizations",
    registered: "847"
  },
  {
    id: 2,
    title: "Zero Trust Security Architecture Implementation",
    description: "Learn how to design and deploy zero trust security models for enterprise environments.",
    date: "December 20, 2024",
    time: "11:00 AM EST",
    speaker: "Michael Rodriguez",
    speakerTitle: "VP of Cybersecurity, Vigno",
    speakerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_143b978a3-1763294952544.png",
    speakerImageAlt: "Professional headshot of Hispanic man with short black hair in navy suit",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f3787661-1764669639800.png",
    imageAlt: "Cybersecurity operations center with multiple monitors showing network security dashboards",
    registered: "1,234"
  }];


  const filteredResources = useMemo(() => {
    return resources?.filter((resource) => {
      const matchesSearch = resource?.title?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
      resource?.description?.toLowerCase()?.includes(filters?.search?.toLowerCase());
      const matchesCategory = filters?.category === 'all' || resource?.category?.toLowerCase()?.replace(/\s+/g, '_') === filters?.category;
      const matchesType = filters?.type === 'all' || resource?.type === filters?.type;
      const matchesIndustry = filters?.industry === 'all' || resource?.industry === filters?.industry || resource?.industry === 'all';
      const matchesTab = activeTab === 'all' || resource?.type === activeTab;

      return matchesSearch && matchesCategory && matchesType && matchesIndustry && matchesTab;
    });
  }, [filters, activeTab]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleSearch = (value) => {
    setFilters((prev) => ({ ...prev, search: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      category: 'all',
      type: 'all',
      industry: 'all'
    });
  };

  const handleDownload = (resource) => {
    console.log('Downloading resource:', resource?.title);
  };

  const handleEnroll = (certification) => {
    console.log('Enrolling in certification:', certification?.title);
  };

  const handleRegister = (webinar) => {
    console.log('Registering for webinar:', webinar?.title);
  };

  const tabs = [
  { id: 'all', label: 'All Resources', icon: 'LayoutGrid' },
  { id: 'whitepaper', label: 'Whitepapers', icon: 'FileText' },
  { id: 'guide', label: 'Guides', icon: 'BookOpen' },
  { id: 'case_study', label: 'Case Studies', icon: 'Briefcase' },
  { id: 'webinar', label: 'Webinars', icon: 'Video' }];


  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="main-content">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Knowledge Hub
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Access comprehensive resources, tools, and insights to accelerate your digital transformation journey
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button variant="default" iconName="Download" iconPosition="left">
                  Download Resources
                </Button>
                <Button variant="outline" iconName="Calendar" iconPosition="left">
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Resource */}
        <section className="container mx-auto px-4 py-12">
          <FeaturedResource resource={featuredResource} onAccess={handleDownload} />
        </section>

        {/* Resource Tabs */}
        <section className="container mx-auto px-4 mb-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {tabs?.map((tab) =>
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === tab?.id ?
              'bg-primary text-primary-foreground shadow-md' :
              'bg-card text-muted-foreground hover:bg-muted'}`
              }>

                <Icon name={tab?.icon} size={18} />
                <span>{tab?.label}</span>
              </button>
            )}
          </div>
        </section>

        {/* Filters */}
        <section className="container mx-auto px-4">
          <FilterSection
            filters={filters}
            onFilterChange={handleFilterChange}
            onSearch={handleSearch}
            onReset={handleResetFilters} />

        </section>

        {/* Resources Grid */}
        <section className="container mx-auto px-4 mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">
              {filteredResources?.length} Resources Found
            </h2>
          </div>
          
          {filteredResources?.length > 0 ?
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources?.map((resource) =>
            <ResourceCard
              key={resource?.id}
              resource={resource}
              onDownload={handleDownload} />

            )}
            </div> :

          <div className="text-center py-16">
              <Icon name="Search" size={64} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No Resources Found</h3>
              <p className="text-muted-foreground mb-6">Try adjusting your filters or search terms</p>
              <Button variant="outline" onClick={handleResetFilters}>
                Clear All Filters
              </Button>
            </div>
          }
        </section>

        {/* Interactive Tools */}
        <section className="bg-muted py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Interactive Tools</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Use our calculators and assessment tools to evaluate technology investments
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {interactiveTools?.map((tool) =>
              <InteractiveTool key={tool?.id} tool={tool} />
              )}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Professional Certifications</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Advance your career with industry-recognized certifications from Vigno Academy
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications?.map((cert) =>
            <CertificationCard
              key={cert?.id}
              certification={cert}
              onEnroll={handleEnroll} />

            )}
          </div>
        </section>

        {/* Upcoming Webinars */}
        <section className="bg-muted py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Upcoming Webinars</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Join live sessions with industry experts and thought leaders
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {upcomingWebinars?.map((webinar) =>
              <UpcomingWebinar
                key={webinar?.id}
                webinar={webinar}
                onRegister={handleRegister} />

              )}
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto">
            <NewsletterSignup />
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-primary to-accent py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">
              Need Personalized Guidance?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Schedule a consultation with our experts to discuss your specific technology challenges and opportunities
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="secondary" size="lg" iconName="Calendar" iconPosition="left">
                Schedule Consultation
              </Button>
              <Button variant="outline" size="lg" iconName="Phone" iconPosition="left">
                Contact Sales
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>);

};

export default Resources;