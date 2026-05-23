import React from 'react';
import Icon from '../../../components/AppIcon';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
            <Icon name="Users" size={20} color="var(--color-primary)" />
            <span className="text-sm font-medium text-primary">Meet the Vigno Team</span>
          </div>
          
          <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
            Architects of Your Digital Future
          </h1>
          
          <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            We're not just technology consultants—we're innovation enablers who bridge the gap between where your organization is today and where it aspires to be tomorrow. Our team combines enterprise reliability with cutting-edge expertise to make advanced technology accessible and actionable.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-2 px-6 py-3 bg-card rounded-lg border border-border">
              <Icon name="Award" size={24} color="var(--color-success)" />
              <div className="text-left">
                <div className="text-2xl font-bold text-foreground">50+</div>
                <div className="text-sm text-muted-foreground">Certifications</div>
              </div>
            </div>
            
            <div className="flex items-center gap-2 px-6 py-3 bg-card rounded-lg border border-border">
              <Icon name="Users" size={24} color="var(--color-accent)" />
              <div className="text-left">
                <div className="text-2xl font-bold text-foreground">120+</div>
                <div className="text-sm text-muted-foreground">Team Members</div>
              </div>
            </div>
            
            <div className="flex items-center gap-2 px-6 py-3 bg-card rounded-lg border border-border">
              <Icon name="TrendingUp" size={24} color="var(--color-primary)" />
              <div className="text-left">
                <div className="text-2xl font-bold text-foreground">15+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;