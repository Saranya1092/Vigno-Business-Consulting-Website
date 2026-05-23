import React from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';


const FilterSection = ({ filters, onFilterChange, onClearFilters }) => {
  const industryOptions = [
    { value: 'all', label: 'All Industries' },
    { value: 'banking', label: 'Banking & Financial Services' },
    { value: 'healthcare', label: 'Healthcare & Life Sciences' },
    { value: 'manufacturing', label: 'Manufacturing & Industrial' },
    { value: 'retail', label: 'Retail & E-commerce' }
  ];

  const solutionOptions = [
    { value: 'all', label: 'All Solutions' },
    { value: 'digital-transformation', label: 'Digital Transformation' },
    { value: 'cloud-migration', label: 'Cloud Migration' },
    { value: 'cybersecurity', label: 'Cybersecurity' },
    { value: 'data-analytics', label: 'Data Analytics' },
    { value: 'ai-ml', label: 'AI & Machine Learning' }
  ];

  const impactOptions = [
    { value: 'all', label: 'All Impact Levels' },
    { value: 'high', label: 'High Impact (>50% improvement)' },
    { value: 'medium', label: 'Medium Impact (25-50% improvement)' },
    { value: 'transformational', label: 'Transformational (>100% improvement)' }
  ];

  return (
    <section className="bg-card border-y border-border py-8">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col lg:flex-row items-start lg:items-end gap-4">
          <div className="flex-1 w-full">
            <Select
              label="Industry"
              options={industryOptions}
              value={filters?.industry}
              onChange={(value) => onFilterChange('industry', value)}
              placeholder="Select industry"
            />
          </div>
          
          <div className="flex-1 w-full">
            <Select
              label="Solution Type"
              options={solutionOptions}
              value={filters?.solution}
              onChange={(value) => onFilterChange('solution', value)}
              placeholder="Select solution"
            />
          </div>
          
          <div className="flex-1 w-full">
            <Select
              label="Impact Level"
              options={impactOptions}
              value={filters?.impact}
              onChange={(value) => onFilterChange('impact', value)}
              placeholder="Select impact"
            />
          </div>
          
          <Button
            variant="outline"
            onClick={onClearFilters}
            iconName="X"
            iconPosition="left"
            className="w-full lg:w-auto"
          >
            Clear Filters
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FilterSection;