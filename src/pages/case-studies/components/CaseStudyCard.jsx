import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CaseStudyCard = ({ caseStudy, onViewDetails }) => {
  return (
    <div className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={caseStudy?.image}
          alt={caseStudy?.imageAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary text-primary-foreground">
            {caseStudy?.industry}
          </span>
        </div>
        {caseStudy?.featured && (
          <div className="absolute top-4 right-4">
            <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-warning text-warning-foreground">
              <Icon name="Star" size={14} />
              <span className="text-xs font-medium">Featured</span>
            </div>
          </div>
        )}
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <Image
            src={caseStudy?.clientLogo}
            alt={caseStudy?.clientLogoAlt}
            className="h-8 w-auto object-contain"
          />
          <span className="text-sm text-muted-foreground">|</span>
          <span className="text-sm font-medium text-foreground">{caseStudy?.clientName}</span>
        </div>
        
        <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
          {caseStudy?.title}
        </h3>
        
        <p className="text-muted-foreground mb-4 line-clamp-3">
          {caseStudy?.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {caseStudy?.solutions?.map((solution, index) => (
            <span
              key={index}
              className="px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground"
            >
              {solution}
            </span>
          ))}
        </div>
        
        <div className="grid grid-cols-3 gap-4 mb-6 pt-4 border-t border-border">
          {caseStudy?.metrics?.map((metric, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">{metric?.value}</div>
              <div className="text-xs text-muted-foreground">{metric?.label}</div>
            </div>
          ))}
        </div>
        
        <Button
          variant="outline"
          fullWidth
          iconName="ArrowRight"
          iconPosition="right"
          onClick={() => onViewDetails(caseStudy)}
        >
          View Full Case Study
        </Button>
      </div>
    </div>
  );
};

export default CaseStudyCard;