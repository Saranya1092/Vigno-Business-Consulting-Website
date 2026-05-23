import React from 'react';
import Icon from '../../../components/AppIcon';

const ServiceFilter = ({ categories, selectedCategory, onCategoryChange, industries, selectedIndustry, onIndustryChange }) => {
  return (
    <div className="bg-card border border-border rounded-xl p-6 mb-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-3">
            <Icon name="Filter" size={18} />
            Filter by Service Category
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onCategoryChange("All")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === "All" ?"bg-primary text-primary-foreground" :"bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              All Services
            </button>
            {categories?.map((category) => (
              <button
                key={category}
                onClick={() => onCategoryChange(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-3">
            <Icon name="Building2" size={18} />
            Filter by Industry
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onIndustryChange("All")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedIndustry === "All" ?"bg-accent text-accent-foreground" :"bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              All Industries
            </button>
            {industries?.map((industry) => (
              <button
                key={industry}
                onClick={() => onIndustryChange(industry)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedIndustry === industry
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {industry}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceFilter;