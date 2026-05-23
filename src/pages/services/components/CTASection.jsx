import React from 'react';
import Icon from '../../../components/AppIcon';

const CTASection = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-primary via-primary/90 to-accent">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg lg:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Schedule a consultation with our experts to discuss how our solutions can drive your digital transformation journey
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-background text-foreground rounded-lg font-semibold hover:bg-background/90 transition-colors shadow-lg">
              <Icon name="Calendar" size={20} />
              Schedule Free Consultation
            </button>
            <button className="inline-flex items-center gap-2 px-8 py-4 border-2 border-primary-foreground text-primary-foreground rounded-lg font-semibold hover:bg-primary-foreground/10 transition-colors">
              <Icon name="Download" size={20} />
              Download Service Catalog
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="p-6 bg-primary-foreground/10 backdrop-blur-sm rounded-xl border border-primary-foreground/20">
              <Icon name="Clock" size={32} color="var(--color-primary-foreground)" className="mx-auto mb-3" />
              <h3 className="text-xl font-semibold text-primary-foreground mb-2">24/7 Support</h3>
              <p className="text-sm text-primary-foreground/80">Round-the-clock technical assistance for your peace of mind</p>
            </div>
            
            <div className="p-6 bg-primary-foreground/10 backdrop-blur-sm rounded-xl border border-primary-foreground/20">
              <Icon name="Users" size={32} color="var(--color-primary-foreground)" className="mx-auto mb-3" />
              <h3 className="text-xl font-semibold text-primary-foreground mb-2">Expert Team</h3>
              <p className="text-sm text-primary-foreground/80">Certified professionals with decades of combined experience</p>
            </div>
            
            <div className="p-6 bg-primary-foreground/10 backdrop-blur-sm rounded-xl border border-primary-foreground/20">
              <Icon name="TrendingUp" size={32} color="var(--color-primary-foreground)" className="mx-auto mb-3" />
              <h3 className="text-xl font-semibold text-primary-foreground mb-2">Proven Results</h3>
              <p className="text-sm text-primary-foreground/80">Track record of successful implementations across industries</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;