import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TechnologyStack = () => {
  const techCategories = [
  {
    category: "Cloud Platforms",
    icon: "Cloud",
    technologies: [
    { name: "AWS", logo: "https://img.rocket.new/generatedImages/rocket_gen_img_14de2e03d-1764664247285.png", logoAlt: "Amazon Web Services cloud platform logo with orange and white color scheme on dark background" },
    { name: "Azure", logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1da214e06-1764660286810.png", logoAlt: "Microsoft Azure cloud services logo featuring blue gradient design on white background" },
    { name: "Google Cloud", logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1bdfcbff5-1764658019385.png", logoAlt: "Google Cloud Platform logo with multicolor design elements on light background" },
    { name: "IBM Cloud", logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1ce55ac87-1764678314180.png", logoAlt: "IBM Cloud computing platform logo with blue corporate branding on white surface" }]

  },
  {
    category: "Security Solutions",
    icon: "Shield",
    technologies: [
    { name: "Palo Alto", logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1e04c5bee-1764706109733.png", logoAlt: "Palo Alto Networks cybersecurity logo with red and black design on modern office background" },
    { name: "Fortinet", logo: "https://img.rocket.new/generatedImages/rocket_gen_img_19edc9a93-1764664248321.png", logoAlt: "Fortinet network security logo featuring red branding on professional technology backdrop" },
    { name: "CrowdStrike", logo: "https://img.rocket.new/generatedImages/rocket_gen_img_12a672e39-1764878776507.png", logoAlt: "CrowdStrike endpoint protection logo with falcon emblem on dark digital background" },
    { name: "Cisco Security", logo: "https://img.rocket.new/generatedImages/rocket_gen_img_101ba58ac-1764996867248.png", logoAlt: "Cisco security solutions logo with blue corporate colors on technology infrastructure background" }]

  },
  {
    category: "Data & Analytics",
    icon: "BarChart3",
    technologies: [
    { name: "Snowflake", logo: "https://img.rocket.new/generatedImages/rocket_gen_img_16f49f87b-1764658017281.png", logoAlt: "Snowflake data warehouse platform logo with blue snowflake icon on white background" },
    { name: "Databricks", logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1a42f9247-1764663235901.png", logoAlt: "Databricks unified analytics logo with orange and red gradient on modern tech background" },
    { name: "Tableau", logo: "https://img.rocket.new/generatedImages/rocket_gen_img_148fb42a8-1764658016859.png", logoAlt: "Tableau data visualization software logo with blue and white design on professional setting" },
    { name: "Power BI", logo: "https://img.rocket.new/generatedImages/rocket_gen_img_13090511d-1764658017294.png", logoAlt: "Microsoft Power BI business intelligence logo with yellow accent on corporate background" }]

  },
  {
    category: "DevOps & Automation",
    icon: "GitBranch",
    technologies: [
    { name: "Jenkins", logo: "https://img.rocket.new/generatedImages/rocket_gen_img_12d5100b2-1764641711965.png", logoAlt: "Jenkins automation server logo with butler mascot on red background in tech environment" },
    { name: "Kubernetes", logo: "https://img.rocket.new/generatedImages/rocket_gen_img_10f8e11e3-1764648543588.png", logoAlt: "Kubernetes container orchestration logo with blue ship wheel design on white background" },
    { name: "Docker", logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1af9eed97-1764675856157.png", logoAlt: "Docker containerization platform logo with blue whale carrying containers on light background" },
    { name: "Terraform", logo: "https://img.rocket.new/generatedImages/rocket_gen_img_183dd939a-1764649043283.png", logoAlt: "Terraform infrastructure as code logo with purple branding on modern technology backdrop" }]

  }];


  const certifications = [
  { name: "ISO 27001", icon: "Award" },
  { name: "SOC 2 Type II", icon: "Shield" },
  { name: "HIPAA Compliant", icon: "FileCheck" },
  { name: "PCI DSS", icon: "CreditCard" },
  { name: "GDPR Ready", icon: "Lock" },
  { name: "FedRAMP", icon: "Building2" }];


  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Icon name="Layers" size={16} />
              <span>Technology Partnerships</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Enterprise-Grade Technology Stack
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We partner with industry-leading technology providers to deliver best-in-class solutions
            </p>
          </div>
          
          <div className="space-y-8 mb-12">
            {techCategories?.map((category, index) =>
            <div key={index} className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon name={category?.icon} size={20} color="var(--color-primary)" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{category?.category}</h3>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {category?.technologies?.map((tech, techIndex) =>
                <div key={techIndex} className="group p-4 bg-background border border-border rounded-lg hover:shadow-md transition-all duration-300 text-center">
                      <div className="w-16 h-16 mx-auto mb-3 rounded-lg overflow-hidden bg-muted flex items-center justify-center">
                        <Image
                      src={tech?.logo}
                      alt={tech?.logoAlt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />

                      </div>
                      <p className="text-sm font-medium text-foreground">{tech?.name}</p>
                    </div>
                )}
                </div>
              </div>
            )}
          </div>
          
          <div className="bg-card border border-border rounded-xl p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-2">Compliance & Certifications</h3>
              <p className="text-muted-foreground">Meeting the highest industry standards for security and compliance</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {certifications?.map((cert, index) =>
              <div key={index} className="p-4 bg-muted/50 rounded-lg text-center hover:bg-muted transition-colors">
                  <Icon name={cert?.icon} size={32} color="var(--color-success)" className="mx-auto mb-2" />
                  <p className="text-xs font-medium text-foreground">{cert?.name}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default TechnologyStack;