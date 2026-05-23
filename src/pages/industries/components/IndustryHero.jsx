import React from 'react';
import Icon from '../../../components/AppIcon';

const IndustryHero = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 lg:py-32">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <Icon name="Building2" size={16} />
            <span>Industry-Specific Solutions</span>
          </div>
          
          <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
            Transforming Industries Through
            <span className="block text-primary mt-2">Technology Excellence</span>
          </h1>
          
          <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Deep sector expertise meets cutting-edge innovation. We deliver tailored technology solutions that address the unique challenges of banking, healthcare, and manufacturing industries.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex items-center gap-2 px-6 py-3 bg-card rounded-lg border border-border">
              <Icon name="Award" size={20} color="var(--color-primary)" />
              <span className="text-sm font-medium text-foreground">15+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2 px-6 py-3 bg-card rounded-lg border border-border">
              <Icon name="Users" size={20} color="var(--color-primary)" />
              <span className="text-sm font-medium text-foreground">200+ Enterprise Clients</span>
            </div>
            <div className="flex items-center gap-2 px-6 py-3 bg-card rounded-lg border border-border">
              <Icon name="TrendingUp" size={20} color="var(--color-primary)" />
              <span className="text-sm font-medium text-foreground">98% Success Rate</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />
    </section>
  );
};

export default IndustryHero;