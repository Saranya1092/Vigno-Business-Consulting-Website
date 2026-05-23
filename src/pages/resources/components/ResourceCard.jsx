import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ResourceCard = ({ resource, onDownload }) => {
  const getIconForType = (type) => {
    const iconMap = {
      whitepaper: 'FileText',
      guide: 'BookOpen',
      case_study: 'Briefcase',
      webinar: 'Video',
      tool: 'Wrench',
      certification: 'Award'
    };
    return iconMap?.[type] || 'File';
  };

  const getColorForType = (type) => {
    const colorMap = {
      whitepaper: 'bg-blue-50 text-blue-600',
      guide: 'bg-emerald-50 text-emerald-600',
      case_study: 'bg-purple-50 text-purple-600',
      webinar: 'bg-amber-50 text-amber-600',
      tool: 'bg-sky-50 text-sky-600',
      certification: 'bg-indigo-50 text-indigo-600'
    };
    return colorMap?.[type] || 'bg-slate-50 text-slate-600';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all duration-300 group">
      <div className="flex items-start gap-4 mb-4">
        <div className={`p-3 rounded-lg ${getColorForType(resource?.type)}`}>
          <Icon name={getIconForType(resource?.type)} size={24} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              {resource?.category}
            </span>
            {resource?.isNew && (
              <span className="px-2 py-0.5 bg-accent text-accent-foreground text-xs font-medium rounded-full">
                New
              </span>
            )}
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
            {resource?.title}
          </h3>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
        {resource?.description}
      </p>
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Icon name="Clock" size={14} />
            <span>{resource?.readTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <Icon name="Download" size={14} />
            <span>{resource?.downloads}</span>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="ArrowRight"
          iconPosition="right"
          onClick={() => onDownload(resource)}
        >
          Access
        </Button>
      </div>
    </div>
  );
};

export default ResourceCard;