import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const IndustryRecognition = () => {
  const certifications = [
  {
    id: 1,
    name: "ISO 27001 Certified",
    icon: "Shield",
    description: "Information Security Management"
  },
  {
    id: 2,
    name: "SOC 2 Type II",
    icon: "CheckCircle",
    description: "Security & Compliance"
  },
  {
    id: 3,
    name: "HIPAA Compliant",
    icon: "Heart",
    description: "Healthcare Data Protection"
  },
  {
    id: 4,
    name: "PCI DSS Level 1",
    icon: "CreditCard",
    description: "Payment Card Security"
  }];


  const awards = [
  {
    id: 1,
    title: "Best Digital Transformation Partner 2024",
    organization: "Tech Excellence Awards",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_159f7e8d1-1764655706086.png",
    logoAlt: "Gold trophy award with star emblem on dark blue background representing technology excellence recognition"
  },
  {
    id: 2,
    title: "Top Cloud Solutions Provider",
    organization: "Cloud Computing Magazine",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1d8bd67d4-1764658949858.png",
    logoAlt: "Modern cloud computing logo with interconnected nodes in blue and white color scheme"
  },
  {
    id: 3,
    title: "Cybersecurity Innovation Award",
    organization: "InfoSec Global Summit",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1652a84ab-1764642425074.png",
    logoAlt: "Shield and lock security emblem in metallic silver finish representing cybersecurity excellence"
  },
  {
    id: 4,
    title: "Enterprise Partner of the Year",
    organization: "Industry Leaders Forum",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_119bd7d54-1764781709213.png",
    logoAlt: "Corporate partnership award badge with handshake symbol in gold and navy blue colors"
  }];


  const partners = [
  {
    id: 1,
    name: "Microsoft Gold Partner",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1028bd26b-1764686082581.png",
    logoAlt: "Microsoft logo in blue and white with four colored squares representing Windows operating system"
  },
  {
    id: 2,
    name: "AWS Advanced Partner",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_178917247-1764648544264.png",
    logoAlt: "Amazon Web Services orange smile logo on white background representing cloud computing services"
  },
  {
    id: 3,
    name: "Google Cloud Partner",
    logo: "https://images.unsplash.com/photo-1728710718080-3cf64d995d2c",
    logoAlt: "Google Cloud multicolored logo with red yellow blue and green elements on white background"
  },
  {
    id: 4,
    name: "Salesforce Partner",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1176553ef-1764664283452.png",
    logoAlt: "Salesforce cloud logo in blue with white cloud icon representing CRM platform"
  },
  {
    id: 5,
    name: "Oracle Partner",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_13a126973-1764871925944.png",
    logoAlt: "Oracle red logo with modern typography on white background representing enterprise software"
  },
  {
    id: 6,
    name: "IBM Business Partner",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_134b8af1c-1764678255722.png",
    logoAlt: "IBM blue striped logo with white letters representing technology and innovation leadership"
  }];


  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-warning/10 text-warning">
            <Icon name="Award" size={20} />
            <span className="text-sm font-medium">Industry Recognition</span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Trusted & Certified Excellence
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our commitment to quality and security is validated by industry-leading certifications and partnerships
          </p>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Certifications & Compliance</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications?.map((cert) =>
            <div
              key={cert?.id}
              className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-lg transition-all duration-300">

                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Icon name={cert?.icon} size={32} color="var(--color-primary)" />
                </div>
                <h4 className="text-lg font-bold text-foreground mb-2">{cert?.name}</h4>
                <p className="text-sm text-muted-foreground">{cert?.description}</p>
              </div>
            )}
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Awards & Recognition</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards?.map((award) =>
            <div
              key={award?.id}
              className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all duration-300">

                <div className="h-24 flex items-center justify-center mb-4">
                  <Image
                  src={award?.logo}
                  alt={award?.logoAlt}
                  className="max-h-full max-w-full object-contain" />

                </div>
                <h4 className="text-base font-bold text-foreground mb-2">{award?.title}</h4>
                <p className="text-sm text-muted-foreground">{award?.organization}</p>
              </div>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Technology Partners</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {partners?.map((partner) =>
            <div
              key={partner?.id}
              className="bg-card border border-border rounded-lg p-6 flex items-center justify-center hover:shadow-lg transition-all duration-300">

                <Image
                src={partner?.logo}
                alt={partner?.logoAlt}
                className="max-h-16 max-w-full object-contain grayscale hover:grayscale-0 transition-all duration-300" />

              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

};

export default IndustryRecognition;