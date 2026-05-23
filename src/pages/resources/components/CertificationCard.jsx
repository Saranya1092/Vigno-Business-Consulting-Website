import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CertificationCard = ({ certification, onEnroll }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <Icon name="Award" size={24} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">{certification?.title}</h3>
            <p className="text-sm text-muted-foreground">{certification?.provider}</p>
          </div>
        </div>
        <span className={`px-3 py-1 text-xs font-medium rounded-full ${
          certification?.level === 'Beginner' ? 'bg-emerald-50 text-emerald-600' :
          certification?.level === 'Intermediate'? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'
        }`}>
          {certification?.level}
        </span>
      </div>
      <p className="text-sm text-muted-foreground mb-4">
        {certification?.description}
      </p>
      <div className="space-y-3 mb-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon name="Clock" size={16} />
          <span>Duration: {certification?.duration}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon name="Users" size={16} />
          <span>{certification?.enrolled} enrolled</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon name="Star" size={16} />
          <span>{certification?.rating} ({certification?.reviews} reviews)</span>
        </div>
      </div>
      <div className="pt-4 border-t border-border">
        <Button
          variant="outline"
          fullWidth
          iconName="BookOpen"
          iconPosition="left"
          onClick={() => onEnroll(certification)}
        >
          View Details
        </Button>
      </div>
    </div>
  );
};

export default CertificationCard;