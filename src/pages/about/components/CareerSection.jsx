import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const CareerSection = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [applicationForm, setApplicationForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    resume: null
  });

  const benefits = [
    {
      id: 1,
      icon: "DollarSign",
      title: "Competitive Compensation",
      description: "Market-leading salaries with performance bonuses and equity options"
    },
    {
      id: 2,
      icon: "Heart",
      title: "Comprehensive Healthcare",
      description: "Medical, dental, vision coverage for you and your family"
    },
    {
      id: 3,
      icon: "Home",
      title: "Remote Flexibility",
      description: "Work from anywhere with flexible hours and home office stipend"
    },
    {
      id: 4,
      icon: "GraduationCap",
      title: "Learning Budget",
      description: "$5,000 annual budget for courses, certifications, and conferences"
    },
    {
      id: 5,
      icon: "Plane",
      title: "Unlimited PTO",
      description: "Take the time you need to recharge and maintain work-life balance"
    },
    {
      id: 6,
      icon: "Users",
      title: "Team Events",
      description: "Regular team building activities and annual company retreats"
    }
  ];

  const openPositions = [
    {
      id: 1,
      title: "Senior Cloud Solutions Architect",
      department: "engineering",
      location: "Remote / New York, NY",
      type: "Full-time",
      experience: "5+ years",
      description: "Lead enterprise cloud transformation projects and architect scalable solutions for Fortune 500 clients.",
      requirements: ["AWS/Azure certifications", "Microservices architecture", "Enterprise experience"]
    },
    {
      id: 2,
      title: "Healthcare IT Consultant",
      department: "consulting",
      location: "Remote / Boston, MA",
      type: "Full-time",
      experience: "3+ years",
      description: "Drive digital transformation initiatives for healthcare organizations with focus on HIPAA compliance.",
      requirements: ["Healthcare IT experience", "HIPAA knowledge", "EHR systems"]
    },
    {
      id: 3,
      title: "DevOps Engineer",
      department: "engineering",
      location: "Remote",
      type: "Full-time",
      experience: "3+ years",
      description: "Build and maintain CI/CD pipelines, automate infrastructure, and optimize deployment processes.",
      requirements: ["Kubernetes", "Terraform", "CI/CD tools"]
    },
    {
      id: 4,
      title: "Financial Services Solutions Lead",
      department: "consulting",
      location: "Remote / Chicago, IL",
      type: "Full-time",
      experience: "7+ years",
      description: "Lead banking technology transformation projects with focus on regulatory compliance and fintech innovation.",
      requirements: ["Banking systems", "Regulatory compliance", "Fintech experience"]
    },
    {
      id: 5,
      title: "Security Architect",
      department: "engineering",
      location: "Remote / San Francisco, CA",
      type: "Full-time",
      experience: "5+ years",
      description: "Design and implement zero-trust security architectures for enterprise clients across industries.",
      requirements: ["CISSP certification", "Zero-trust architecture", "Threat modeling"]
    },
    {
      id: 6,
      title: "Manufacturing Solutions Consultant",
      department: "consulting",
      location: "Remote / Detroit, MI",
      type: "Full-time",
      experience: "4+ years",
      description: "Implement Industry 4.0 solutions including IoT, smart manufacturing, and predictive maintenance systems.",
      requirements: ["Industry 4.0", "IoT platforms", "Manufacturing experience"]
    }
  ];

  const departmentOptions = [
    { value: 'all', label: 'All Departments' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'consulting', label: 'Consulting' },
    { value: 'leadership', label: 'Leadership' }
  ];

  const experienceOptions = [
    { value: '', label: 'Select experience level' },
    { value: '0-2', label: '0-2 years' },
    { value: '3-5', label: '3-5 years' },
    { value: '5-10', label: '5-10 years' },
    { value: '10+', label: '10+ years' }
  ];

  const filteredPositions = selectedDepartment === 'all'
    ? openPositions
    : openPositions?.filter(pos => pos?.department === selectedDepartment);

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setApplicationForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setApplicationForm(prev => ({ ...prev, resume: e?.target?.files?.[0] }));
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    console.log('Application submitted:', applicationForm);
    alert('Thank you for your application! Our team will review it and contact you within 5 business days.');
  };

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 rounded-full mb-4">
            <Icon name="Briefcase" size={20} color="var(--color-success)" />
            <span className="text-sm font-medium text-success">Join Our Team</span>
          </div>
          
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Build Your Career with Vigno
          </h2>
          
          <p className="text-lg text-muted-foreground">
            Join a team of passionate innovators who are shaping the future of enterprise technology. We're always looking for talented individuals who share our values.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {benefits?.map((benefit) => (
            <div 
              key={benefit?.id}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                <Icon name={benefit?.icon} size={24} color="var(--color-primary)" />
              </div>
              
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {benefit?.title}
              </h3>
              
              <p className="text-sm text-muted-foreground">
                {benefit?.description}
              </p>
            </div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl lg:text-3xl font-bold text-foreground">
              Open Positions ({filteredPositions?.length})
            </h3>
            
            <Select
              options={departmentOptions}
              value={selectedDepartment}
              onChange={setSelectedDepartment}
              className="w-48"
            />
          </div>

          <div className="space-y-4">
            {filteredPositions?.map((position) => (
              <div 
                key={position?.id}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold text-foreground mb-2">
                      {position?.title}
                    </h4>
                    
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Icon name="MapPin" size={16} />
                        <span>{position?.location}</span>
                      </div>
                      
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Icon name="Clock" size={16} />
                        <span>{position?.type}</span>
                      </div>
                      
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Icon name="Briefcase" size={16} />
                        <span>{position?.experience}</span>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground mb-4">
                      {position?.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {position?.requirements?.map((req, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-muted text-xs font-medium text-foreground rounded-full"
                        >
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <Button 
                    variant="default"
                    iconName="ArrowRight"
                    iconPosition="right"
                    onClick={() => {
                      setApplicationForm(prev => ({ ...prev, position: position?.title }));
                      document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Apply Now
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="application-form" className="max-w-3xl mx-auto bg-card border border-border rounded-2xl p-8 lg:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-3">
              Submit Your Application
            </h3>
            <p className="text-muted-foreground">
              Fill out the form below and we'll get back to you within 5 business days.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Full Name"
                type="text"
                name="fullName"
                placeholder="John Doe"
                value={applicationForm?.fullName}
                onChange={handleInputChange}
                required
              />

              <Input
                label="Email Address"
                type="email"
                name="email"
                placeholder="john.doe@example.com"
                value={applicationForm?.email}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Phone Number"
                type="tel"
                name="phone"
                placeholder="+1 (555) 123-4567"
                value={applicationForm?.phone}
                onChange={handleInputChange}
                required
              />

              <Select
                label="Years of Experience"
                options={experienceOptions}
                value={applicationForm?.experience}
                onChange={(value) => setApplicationForm(prev => ({ ...prev, experience: value }))}
                required
              />
            </div>

            <Input
              label="Position Applied For"
              type="text"
              name="position"
              placeholder="Select a position from above"
              value={applicationForm?.position}
              onChange={handleInputChange}
              required
            />

            <Input
              label="Upload Resume"
              type="file"
              name="resume"
              description="PDF, DOC, or DOCX (Max 5MB)"
              onChange={handleFileChange}
              required
            />

            <div className="flex items-center gap-4 pt-4">
              <Button 
                type="submit"
                variant="default"
                iconName="Send"
                iconPosition="right"
                fullWidth
              >
                Submit Application
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CareerSection;