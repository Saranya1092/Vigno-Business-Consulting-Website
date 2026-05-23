import React from 'react';
import Icon from '../../../components/AppIcon';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-24 lg:py-32">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-primary/10 text-primary">
            <Icon name="Award" size={20} />
            <span className="text-sm font-medium">Proven Results Across Industries</span>
          </div>
          
          <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
            Real Success Stories,
            <span className="block text-primary mt-2">Measurable Impact</span>
          </h1>
          
          <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Discover how leading organizations across banking, healthcare, and manufacturing have transformed their operations through strategic technology partnerships with Vigno.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex items-center gap-2 px-6 py-3 rounded-lg bg-card border border-border">
              <Icon name="TrendingUp" size={24} color="var(--color-success)" />
              <div className="text-left">
                <div className="text-2xl font-bold text-foreground">$127M+</div>
                <div className="text-sm text-muted-foreground">Cost Savings Delivered</div>
              </div>
            </div>
            
            <div className="flex items-center gap-2 px-6 py-3 rounded-lg bg-card border border-border">
              <Icon name="Users" size={24} color="var(--color-accent)" />
              <div className="text-left">
                <div className="text-2xl font-bold text-foreground">150+</div>
                <div className="text-sm text-muted-foreground">Successful Projects</div>
              </div>
            </div>
            
            <div className="flex items-center gap-2 px-6 py-3 rounded-lg bg-card border border-border">
              <Icon name="Star" size={24} color="var(--color-warning)" />
              <div className="text-left">
                <div className="text-2xl font-bold text-foreground">98%</div>
                <div className="text-sm text-muted-foreground">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;