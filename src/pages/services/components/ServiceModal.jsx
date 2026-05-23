import React from 'react';
import Icon from '../../../components/AppIcon';


const ServiceModal = ({ service, onClose }) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-card border border-border rounded-xl shadow-lg overflow-hidden animate-slide-in">
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 bg-card border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Icon name={service?.icon} size={24} color="var(--color-primary)" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">{service?.title}</h2>
              <p className="text-sm text-muted-foreground">{service?.category}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
            aria-label="Close modal"
          >
            <Icon name="X" size={24} />
          </button>
        </div>
        
        <div className="overflow-y-auto max-h-[calc(90vh-88px)] p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-3">Overview</h3>
            <p className="text-muted-foreground leading-relaxed">{service?.description}</p>
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-3">Key Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {service?.features?.map((feature, index) => (
                <div key={index} className="flex items-start gap-2 p-3 bg-muted/50 rounded-lg">
                  <Icon name="Check" size={18} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-3">Business Benefits</h3>
            <div className="space-y-3">
              {service?.benefits?.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-accent/5 border border-accent/20 rounded-lg">
                  <Icon name="TrendingUp" size={20} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-3">Technology Stack</h3>
            <div className="flex flex-wrap gap-2">
              {service?.technologies?.map((tech, index) => (
                <span key={index} className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Icon name="Clock" size={20} color="var(--color-primary)" />
                <span className="text-sm font-medium text-foreground">Implementation</span>
              </div>
              <p className="text-lg font-semibold text-foreground">{service?.implementationTime}</p>
            </div>
            
            <div className="p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Icon name="TrendingUp" size={20} color="var(--color-success)" />
                <span className="text-sm font-medium text-foreground">ROI Timeline</span>
              </div>
              <p className="text-lg font-semibold text-foreground">{service?.roiTimeline}</p>
            </div>
            
            <div className="p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Icon name="Users" size={20} color="var(--color-accent)" />
                <span className="text-sm font-medium text-foreground">Team Size</span>
              </div>
              <p className="text-lg font-semibold text-foreground">{service?.teamSize}</p>
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-3">Industry Applications</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {service?.industries?.map((industry, index) => (
                <div key={index} className="p-3 bg-card border border-border rounded-lg text-center">
                  <Icon name="Building2" size={24} color="var(--color-muted-foreground)" className="mx-auto mb-2" />
                  <span className="text-xs text-foreground">{industry}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <button className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              <Icon name="Calendar" size={20} />
              Schedule Demo
            </button>
            <button className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 border border-border rounded-lg font-medium hover:bg-muted transition-colors">
              <Icon name="Download" size={20} />
              Download Datasheet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceModal;