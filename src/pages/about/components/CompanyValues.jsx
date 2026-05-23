import React from 'react';
import Icon from '../../../components/AppIcon';

const CompanyValues = () => {
  const values = [
    {
      id: 1,
      icon: "Target",
      title: "Innovation-Forward",
      description: "We balance proven reliability with cutting-edge technological advancement, constantly exploring emerging solutions while maintaining enterprise-grade stability.",
      color: "var(--color-primary)"
    },
    {
      id: 2,
      icon: "Users",
      title: "Partnership-Oriented",
      description: "We emphasize collaboration and long-term relationships over transactional service delivery, becoming true extensions of your team.",
      color: "var(--color-accent)"
    },
    {
      id: 3,
      icon: "Shield",
      title: "Results-Focused",
      description: "Every engagement emphasizes measurable outcomes and business impact, with clear metrics that demonstrate tangible value creation.",
      color: "var(--color-success)"
    },
    {
      id: 4,
      icon: "Lightbulb",
      title: "Industry-Intelligent",
      description: "Deep understanding of sector-specific challenges and regulatory requirements across banking, healthcare, and manufacturing.",
      color: "var(--color-warning)"
    },
    {
      id: 5,
      icon: "Heart",
      title: "Approachable Expertise",
      description: "Confident expertise without intimidating jargon—making complex technology understandable and actionable for all stakeholders.",
      color: "var(--color-trust-builder)"
    },
    {
      id: 6,
      icon: "Zap",
      title: "Confident Progress",
      description: "Empowering businesses to embrace technological advancement without fear or complexity, architecting futures with clarity.",
      color: "var(--color-conversion-accent)"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Icon name="Compass" size={20} color="var(--color-primary)" />
            <span className="text-sm font-medium text-primary">Our Values</span>
          </div>
          
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            What Drives Us Forward
          </h2>
          
          <p className="text-lg text-muted-foreground">
            Our core values shape every client engagement, team interaction, and technological decision we make.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {values?.map((value) => (
            <div 
              key={value?.id}
              className="group bg-card border border-border rounded-xl p-6 lg:p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-center w-14 h-14 rounded-lg bg-primary/10 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Icon name={value?.icon} size={28} color={value?.color} />
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {value?.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {value?.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompanyValues;