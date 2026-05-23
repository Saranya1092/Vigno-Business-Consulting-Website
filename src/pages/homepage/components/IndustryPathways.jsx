import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const IndustryPathways = () => {
  const industries = [
  {
    id: 1,
    name: "Banking & Financial Services",
    description: "Secure, compliant solutions for modern financial institutions",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_15d0295ec-1764641103732.png",
    imageAlt: "Modern banking office interior with glass walls, professional employees working at computers in open floor plan with blue accent lighting",
    icon: "Building2",
    solutions: [
    "Core Banking Modernization",
    "Payment Processing Systems",
    "Fraud Detection AI",
    "Regulatory Compliance Automation"],

    stats: {
      clients: "150+",
      savings: "$50M+",
      uptime: "99.99%"
    }
  },
  {
    id: 2,
    name: "Healthcare & Life Sciences",
    description: "Patient-centric technology improving care delivery",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_14c968347-1764642437513.png",
    imageAlt: "Healthcare professional in white coat using digital tablet in modern hospital corridor with medical equipment and bright natural lighting",
    icon: "Heart",
    solutions: [
    "Electronic Health Records",
    "Telemedicine Platforms",
    "Medical IoT Integration",
    "HIPAA Compliance Solutions"],

    stats: {
      clients: "200+",
      savings: "$35M+",
      uptime: "99.95%"
    }
  },
  {
    id: 3,
    name: "Manufacturing & Industrial",
    description: "Smart factory solutions driving operational excellence",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1836d87bc-1764648555662.png",
    imageAlt: "Industrial manufacturing plant floor with robotic assembly lines, automated machinery, and workers in safety gear monitoring production systems",
    icon: "Factory",
    solutions: [
    "Industrial IoT Sensors",
    "Predictive Maintenance",
    "Supply Chain Optimization",
    "Quality Control Automation"],

    stats: {
      clients: "100+",
      savings: "$75M+",
      uptime: "99.9%"
    }
  }];


  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Industry-Specific Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Deep expertise tailored to your sector's unique challenges
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {industries?.map((industry) =>
          <div
            key={industry?.id}
            className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-2xl transition-all group">

              <div className="relative h-48 overflow-hidden">
                <Image
                src={industry?.image}
                alt={industry?.imageAlt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />

                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent"></div>
                <div className="absolute bottom-4 left-4 flex items-center gap-3">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/90 backdrop-blur-sm">
                    <Icon name={industry?.icon} size={24} color="white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{industry?.name}</h3>
                </div>
              </div>

              <div className="p-6">
                <p className="text-muted-foreground mb-6">
                  {industry?.description}
                </p>

                <div className="space-y-3 mb-6">
                  <p className="text-sm font-semibold text-foreground">Key Solutions:</p>
                  {industry?.solutions?.map((solution, idx) =>
                <div key={idx} className="flex items-center gap-2">
                      <Icon name="Check" size={16} color="var(--color-success)" />
                      <span className="text-sm text-muted-foreground">{solution}</span>
                    </div>
                )}
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-muted/30 rounded-lg">
                  <div className="text-center">
                    <p className="text-xl font-bold text-primary">{industry?.stats?.clients}</p>
                    <p className="text-xs text-muted-foreground">Clients</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-bold text-primary">{industry?.stats?.savings}</p>
                    <p className="text-xs text-muted-foreground">Saved</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-bold text-primary">{industry?.stats?.uptime}</p>
                    <p className="text-xs text-muted-foreground">Uptime</p>
                  </div>
                </div>

                <Link
                to="/industries"
                className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">

                  <span>Explore Solutions</span>
                  <Icon name="ArrowRight" size={20} />
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="mt-16 bg-gradient-to-br from-primary/10 via-accent/5 to-background p-8 lg:p-12 rounded-2xl border border-border">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Don't See Your Industry?
              </h3>
              <p className="text-muted-foreground mb-6">
                We work across diverse sectors including retail, education, logistics, and more. Our adaptable solutions can be customized for any industry's unique requirements.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                  <Icon name="MessageSquare" size={20} />
                  <span>Discuss Your Needs</span>
                </button>
                <Link
                  to="/industries"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-card text-foreground border border-border rounded-lg font-medium hover:border-primary/50 transition-colors">

                  <Icon name="Grid" size={20} />
                  <span>View All Industries</span>
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card p-6 rounded-xl border border-border">
                <Icon name="ShoppingCart" size={32} color="var(--color-primary)" className="mb-3" />
                <p className="font-semibold text-foreground">Retail</p>
                <p className="text-sm text-muted-foreground mt-2">E-commerce & POS solutions</p>
              </div>
              <div className="bg-card p-6 rounded-xl border border-border">
                <Icon name="GraduationCap" size={32} color="var(--color-primary)" className="mb-3" />
                <p className="font-semibold text-foreground">Education</p>
                <p className="text-sm text-muted-foreground mt-2">Learning management systems</p>
              </div>
              <div className="bg-card p-6 rounded-xl border border-border">
                <Icon name="Truck" size={32} color="var(--color-primary)" className="mb-3" />
                <p className="font-semibold text-foreground">Logistics</p>
                <p className="text-sm text-muted-foreground mt-2">Supply chain optimization</p>
              </div>
              <div className="bg-card p-6 rounded-xl border border-border">
                <Icon name="Zap" size={32} color="var(--color-primary)" className="mb-3" />
                <p className="font-semibold text-foreground">Energy</p>
                <p className="text-sm text-muted-foreground mt-2">Smart grid solutions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default IndustryPathways;