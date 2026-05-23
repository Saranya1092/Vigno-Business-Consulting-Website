import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CaseStudyPreview = ({ caseStudy }) => {
  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={caseStudy?.image}
          alt={caseStudy?.imageAlt}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-primary text-primary-foreground rounded-full text-xs font-medium">
            {caseStudy?.industry}
          </span>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <Image
            src={caseStudy?.clientLogo}
            alt={caseStudy?.clientLogoAlt}
            className="h-8 w-auto object-contain"
          />
          <span className="text-sm font-medium text-muted-foreground">{caseStudy?.client}</span>
        </div>
        
        <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2">
          {caseStudy?.title}
        </h3>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
          {caseStudy?.description}
        </p>
        
        <div className="grid grid-cols-3 gap-3 mb-4">
          {caseStudy?.results?.map((result, index) => (
            <div key={index} className="text-center p-3 bg-muted rounded-lg">
              <div className="text-lg font-bold text-primary mb-1">{result?.value}</div>
              <div className="text-xs text-muted-foreground">{result?.metric}</div>
            </div>
          ))}
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="Clock" size={16} />
            <span>{caseStudy?.duration}</span>
          </div>
          <button className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors">
            <span>Read Full Story</span>
            <Icon name="ArrowRight" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyPreview;