import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const UpcomingWebinar = ({ webinar, onRegister }) => {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={webinar?.image}
          alt={webinar?.imageAlt}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-error text-error-foreground text-xs font-semibold rounded-full">
            LIVE
          </span>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <Icon name="Calendar" size={16} color="var(--color-muted-foreground)" />
          <span className="text-sm text-muted-foreground">{webinar?.date}</span>
          <span className="text-muted-foreground">•</span>
          <Icon name="Clock" size={16} color="var(--color-muted-foreground)" />
          <span className="text-sm text-muted-foreground">{webinar?.time}</span>
        </div>

        <h3 className="text-xl font-semibold text-foreground mb-3">
          {webinar?.title}
        </h3>

        <p className="text-sm text-muted-foreground mb-4">
          {webinar?.description}
        </p>

        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border">
          <Image
            src={webinar?.speakerImage}
            alt={webinar?.speakerImageAlt}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-medium text-foreground">{webinar?.speaker}</p>
            <p className="text-xs text-muted-foreground">{webinar?.speakerTitle}</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="Users" size={16} />
            <span>{webinar?.registered} registered</span>
          </div>
          <Button
            variant="default"
            size="sm"
            iconName="UserPlus"
            iconPosition="left"
            onClick={() => onRegister(webinar)}
          >
            Register
          </Button>
        </div>
      </div>
    </div>
  );
};

export default UpcomingWebinar;