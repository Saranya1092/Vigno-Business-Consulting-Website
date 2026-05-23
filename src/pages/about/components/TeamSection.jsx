import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TeamSection = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filters = [
  { id: 'all', label: 'All Team', icon: 'Users' },
  { id: 'leadership', label: 'Leadership', icon: 'Crown' },
  { id: 'engineering', label: 'Engineering', icon: 'Code' },
  { id: 'consulting', label: 'Consulting', icon: 'Briefcase' }];


  const teamMembers = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Chief Technology Officer",
    department: "leadership",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f1230b9d-1763294070661.png",
    imageAlt: "Professional Asian woman with long black hair wearing navy blazer and white shirt smiling confidently in modern office setting",
    bio: "15+ years leading digital transformation initiatives for Fortune 500 companies",
    certifications: ["AWS Solutions Architect", "TOGAF Certified", "PMP"],
    linkedin: "#",
    expertise: ["Cloud Architecture", "Digital Strategy", "Enterprise Transformation"]
  },
  {
    id: 2,
    name: "Marcus Rodriguez",
    role: "VP of Engineering",
    department: "leadership",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_15b77df62-1763294920656.png",
    imageAlt: "Hispanic male executive with short dark hair in charcoal suit and burgundy tie standing in corporate boardroom with glass walls",
    bio: "Former tech lead at major cloud providers, specializing in scalable systems",
    certifications: ["Google Cloud Architect", "Kubernetes Administrator", "CISSP"],
    linkedin: "#",
    expertise: ["System Design", "DevOps", "Security Architecture"]
  },
  {
    id: 3,
    name: "Emily Thompson",
    role: "Director of Healthcare Solutions",
    department: "consulting",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_15237484c-1764771683732.png",
    imageAlt: "Caucasian woman with blonde hair in professional gray suit holding tablet in modern healthcare facility with medical equipment visible",
    bio: "Healthcare IT specialist with deep HIPAA compliance and EHR integration expertise",
    certifications: ["CHCIO", "CPHIMS", "Six Sigma Black Belt"],
    linkedin: "#",
    expertise: ["Healthcare IT", "Compliance", "EHR Systems"]
  },
  {
    id: 4,
    name: "David Park",
    role: "Lead Solutions Architect",
    department: "engineering",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1fa588d57-1763293899416.png",
    imageAlt: "Asian male professional with glasses wearing white dress shirt working on laptop in bright modern office with city skyline view",
    bio: "Architect of enterprise-scale cloud migrations and microservices implementations",
    certifications: ["Azure Solutions Architect", "Terraform Associate", "CKAD"],
    linkedin: "#",
    expertise: ["Cloud Migration", "Microservices", "Infrastructure as Code"]
  },
  {
    id: 5,
    name: "Aisha Patel",
    role: "Financial Services Practice Lead",
    department: "consulting",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f8e622ff-1764664594233.png",
    imageAlt: "Indian woman with dark hair in elegant black blazer presenting financial data on large screen in executive conference room",
    bio: "Banking technology expert with focus on regulatory compliance and fintech innovation",
    certifications: ["CISA", "CAMS", "FRM"],
    linkedin: "#",
    expertise: ["Banking Systems", "Regulatory Compliance", "Fintech"]
  },
  {
    id: 6,
    name: "James Wilson",
    role: "Senior DevOps Engineer",
    department: "engineering",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1971f2b09-1763295177912.png",
    imageAlt: "Caucasian male engineer with beard wearing casual blue shirt working on multiple monitors in tech startup office environment",
    bio: "CI/CD pipeline specialist with expertise in automation and infrastructure optimization",
    certifications: ["Jenkins Engineer", "Docker Certified", "AWS DevOps"],
    linkedin: "#",
    expertise: ["CI/CD", "Automation", "Container Orchestration"]
  },
  {
    id: 7,
    name: "Lisa Anderson",
    role: "Manufacturing Solutions Director",
    department: "consulting",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_145099d0a-1764662673849.png",
    imageAlt: "Professional woman with auburn hair in white blouse and navy pants walking through modern manufacturing facility with robotic equipment",
    bio: "Industry 4.0 transformation leader with IoT and smart manufacturing expertise",
    certifications: ["ISA-95 Certified", "Lean Six Sigma", "IoT Specialist"],
    linkedin: "#",
    expertise: ["Industry 4.0", "IoT", "Smart Manufacturing"]
  },
  {
    id: 8,
    name: "Robert Kim",
    role: "Principal Security Architect",
    department: "engineering",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_149cd97e1-1764664115679.png",
    imageAlt: "Korean male cybersecurity expert with short black hair in dark suit analyzing security data on holographic display in high-tech operations center",
    bio: "Cybersecurity veteran specializing in zero-trust architecture and threat intelligence",
    certifications: ["CISSP", "CEH", "OSCP"],
    linkedin: "#",
    expertise: ["Zero Trust", "Threat Intelligence", "Security Operations"]
  }];


  const filteredMembers = selectedFilter === 'all' ?
  teamMembers :
  teamMembers?.filter((member) => member?.department === selectedFilter);

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full mb-4">
            <Icon name="Users" size={20} color="var(--color-accent)" />
            <span className="text-sm font-medium text-accent">Our Team</span>
          </div>
          
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Meet the Experts Behind Your Success
          </h2>
          
          <p className="text-lg text-muted-foreground">
            Industry-certified professionals with deep expertise across technology domains and business sectors.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {filters?.map((filter) =>
          <button
            key={filter?.id}
            onClick={() => setSelectedFilter(filter?.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
            selectedFilter === filter?.id ?
            'bg-primary text-primary-foreground shadow-md' :
            'bg-card text-muted-foreground hover:bg-muted border border-border'}`
            }>

              <Icon name={filter?.icon} size={18} />
              <span>{filter?.label}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {filteredMembers?.map((member) =>
          <div
            key={member?.id}
            className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2">

              <div className="relative h-64 overflow-hidden">
                <Image
                src={member?.image}
                alt={member?.imageAlt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />

                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-1">
                  {member?.name}
                </h3>
                
                <p className="text-sm text-primary font-medium mb-3">
                  {member?.role}
                </p>
                
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {member?.bio}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {member?.expertise?.slice(0, 2)?.map((skill, index) =>
                <span
                  key={index}
                  className="px-2 py-1 bg-muted text-xs font-medium text-foreground rounded">

                      {skill}
                    </span>
                )}
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Icon name="Award" size={14} />
                    <span>{member?.certifications?.length} Certs</span>
                  </div>
                  
                  <a
                  href={member?.linkedin}
                  className="p-2 rounded-md hover:bg-muted transition-colors"
                  aria-label={`Connect with ${member?.name} on LinkedIn`}>

                    <Icon name="Linkedin" size={18} color="var(--color-primary)" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default TeamSection;