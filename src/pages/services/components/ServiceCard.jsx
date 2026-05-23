import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';


const ServiceCard = ({ service, onLearnMore }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="group relative bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300">
      <div className="flex items-start gap-4 mb-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
          <Icon name={service?.icon} size={24} color="var(--color-primary)" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-foreground mb-2">{service?.title}</h3>
          <p className="text-sm text-muted-foreground">{service?.category}</p>
        </div>
      </div>
      <p className="text-muted-foreground mb-4 line-clamp-3">
        {service?.description}
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
        {service?.features?.slice(0, 3)?.map((feature, index) => (
          <span key={index} className="inline-flex items-center gap-1 px-3 py-1 bg-muted rounded-full text-xs text-foreground">
            <Icon name="Check" size={14} color="var(--color-success)" />
            {feature}
          </span>
        ))}
      </div>
      {isExpanded && (
        <div className="mb-4 p-4 bg-muted/50 rounded-lg animate-fade-in">
          <h4 className="font-semibold text-sm text-foreground mb-2">Key Benefits:</h4>
          <ul className="space-y-2">
            {service?.benefits?.map((benefit, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Icon name="ChevronRight" size={16} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
          
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Implementation Time:</span>
              <span className="font-medium text-foreground">{service?.implementationTime}</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-2">
              <span className="text-muted-foreground">ROI Timeline:</span>
              <span className="font-medium text-foreground">{service?.roiTimeline}</span>
            </div>
          </div>
        </div>
      )}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors"
        >
          <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
          {isExpanded ? "Show Less" : "Learn More"}
        </button>
        <button
          onClick={() => onLearnMore(service)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          <Icon name="ArrowRight" size={16} />
          Details
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;