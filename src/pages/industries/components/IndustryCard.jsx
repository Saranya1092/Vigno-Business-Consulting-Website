import React from 'react';

import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const IndustryCard = ({ industry }) => {
  return (
    <div className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={industry?.image}
          alt={industry?.imageAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-primary/10 rounded-lg backdrop-blur-sm">
              <Icon name={industry?.icon} size={24} color="var(--color-primary)" />
            </div>
            <h3 className="text-2xl font-bold text-foreground">{industry?.name}</h3>
          </div>
        </div>
      </div>
      <div className="p-6">
        <p className="text-muted-foreground mb-6 line-clamp-3">
          {industry?.description}
        </p>
        
        <div className="space-y-4 mb-6">
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-2">Key Solutions</h4>
            <div className="flex flex-wrap gap-2">
              {industry?.solutions?.map((solution, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-muted rounded-full text-xs font-medium text-foreground"
                >
                  {solution}
                </span>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-2">Compliance Standards</h4>
            <div className="flex flex-wrap gap-2">
              {industry?.compliance?.map((standard, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-success/10 text-success rounded-full text-xs font-medium"
                >
                  {standard}
                </span>
              ))}
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-muted rounded-lg">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">{industry?.stats?.clients}</div>
            <div className="text-xs text-muted-foreground">Clients</div>
          </div>
          <div className="text-center border-x border-border">
            <div className="text-2xl font-bold text-primary mb-1">{industry?.stats?.projects}</div>
            <div className="text-xs text-muted-foreground">Projects</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">{industry?.stats?.satisfaction}</div>
            <div className="text-xs text-muted-foreground">Satisfaction</div>
          </div>
        </div>
        
        <Button
          variant="outline"
          fullWidth
          iconName="ArrowRight"
          iconPosition="right"
        >
          Explore {industry?.name} Solutions
        </Button>
      </div>
    </div>
  );
};

export default IndustryCard;