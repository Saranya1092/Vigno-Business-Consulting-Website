import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedResource = ({ resource, onAccess }) => {
  return (
    <div className="bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 rounded-xl p-8 mb-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full uppercase tracking-wide">
              Featured Resource
            </span>
            {resource?.isNew && (
              <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full">
                New Release
              </span>
            )}
          </div>
          
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {resource?.title}
          </h2>
          
          <p className="text-muted-foreground mb-6 text-lg">
            {resource?.description}
          </p>
          
          <div className="flex flex-wrap items-center gap-6 mb-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Icon name="Calendar" size={16} />
              <span>{resource?.publishDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="Clock" size={16} />
              <span>{resource?.readTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="Download" size={16} />
              <span>{resource?.downloads} downloads</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <Button
              variant="default"
              iconName="Download"
              iconPosition="left"
              onClick={() => onAccess(resource)}
            >
              Download Now
            </Button>
            <Button
              variant="outline"
              iconName="Eye"
              iconPosition="left"
            >
              Preview
            </Button>
          </div>
        </div>
        
        <div className="relative h-80 rounded-lg overflow-hidden">
          <Image
            src={resource?.image}
            alt={resource?.imageAlt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        </div>
      </div>
    </div>
  );
};

export default FeaturedResource;