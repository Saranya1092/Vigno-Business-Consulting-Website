import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const certifications = [
  {
    id: 1,
    name: "ISO 27001",
    description: "Information Security Management",
    icon: "Shield"
  },
  {
    id: 2,
    name: "SOC 2 Type II",
    description: "Security & Compliance",
    icon: "Lock"
  },
  {
    id: 3,
    name: "HIPAA Compliant",
    description: "Healthcare Data Protection",
    icon: "Heart"
  },
  {
    id: 4,
    name: "PCI DSS",
    description: "Payment Card Security",
    icon: "CreditCard"
  }];


  const clients = [
  {
    id: 1,
    name: "Global Financial Corp",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1d9a15f46-1764649042803.png",
    logoAlt: "Modern minimalist logo of Global Financial Corp featuring blue geometric shapes and professional typography"
  },
  {
    id: 2,
    name: "HealthTech Solutions",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_17e5785bf-1764669191217.png",
    logoAlt: "Clean healthcare technology company logo with medical cross symbol in teal and white color scheme"
  },
  {
    id: 3,
    name: "Manufacturing Plus",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1c5eaf036-1764674640769.png",
    logoAlt: "Industrial manufacturing company logo featuring gear icon and bold sans-serif lettering in dark gray"
  },
  {
    id: 4,
    name: "Retail Innovations",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1b896625c-1764670825205.png",
    logoAlt: "Contemporary retail brand logo with shopping bag symbol and modern typography in vibrant orange"
  },
  {
    id: 5,
    name: "Tech Enterprises",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1b6903149-1764674645574.png",
    logoAlt: "Technology company logo featuring abstract circuit pattern and futuristic font in electric blue"
  },
  {
    id: 6,
    name: "Banking Solutions",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1926a9aa2-1764849006212.png",
    logoAlt: "Professional banking institution logo with pillar icon and serif typography in navy blue and gold"
  }];


  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Certified and compliant with the highest industry standards
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {certifications?.map((cert) =>
          <div
            key={cert?.id}
            className="bg-card p-6 rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-lg">

              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                <Icon name={cert?.icon} size={24} color="var(--color-primary)" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{cert?.name}</h3>
              <p className="text-sm text-muted-foreground">{cert?.description}</p>
            </div>
          )}
        </div>

        <div className="border-t border-border pt-12">
          <p className="text-center text-sm text-muted-foreground mb-8 uppercase tracking-wider">
            Powering Digital Transformation For
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {clients?.map((client) =>
            <div
              key={client?.id}
              className="flex items-center justify-center p-4 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">

                <img
                src={client?.logo}
                alt={client?.logoAlt}
                className="max-h-12 w-auto object-contain" />

              </div>
            )}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6">
            <p className="text-4xl font-bold text-primary mb-2">500+</p>
            <p className="text-muted-foreground">Successful Projects</p>
          </div>
          <div className="text-center p-6">
            <p className="text-4xl font-bold text-primary mb-2">98%</p>
            <p className="text-muted-foreground">Client Satisfaction</p>
          </div>
          <div className="text-center p-6">
            <p className="text-4xl font-bold text-primary mb-2">15+</p>
            <p className="text-muted-foreground">Years Experience</p>
          </div>
        </div>
      </div>
    </section>);

};

export default TrustSignals;