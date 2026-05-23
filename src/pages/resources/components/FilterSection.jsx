import React from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const FilterSection = ({ filters, onFilterChange, onSearch, onReset }) => {
  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'digital_transformation', label: 'Digital Transformation' },
    { value: 'cloud_solutions', label: 'Cloud Solutions' },
    { value: 'cybersecurity', label: 'Cybersecurity' },
    { value: 'data_analytics', label: 'Data Analytics' },
    { value: 'ai_ml', label: 'AI & Machine Learning' }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'whitepaper', label: 'Whitepapers' },
    { value: 'guide', label: 'Guides' },
    { value: 'case_study', label: 'Case Studies' },
    { value: 'webinar', label: 'Webinars' },
    { value: 'tool', label: 'Tools' },
    { value: 'certification', label: 'Certifications' }
  ];

  const industryOptions = [
    { value: 'all', label: 'All Industries' },
    { value: 'financial', label: 'Financial Services' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'manufacturing', label: 'Manufacturing' },
    { value: 'retail', label: 'Retail' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Input
          type="search"
          placeholder="Search resources..."
          value={filters?.search}
          onChange={(e) => onSearch(e?.target?.value)}
        />
        
        <Select
          options={categoryOptions}
          value={filters?.category}
          onChange={(value) => onFilterChange('category', value)}
          placeholder="Select category"
        />
        
        <Select
          options={typeOptions}
          value={filters?.type}
          onChange={(value) => onFilterChange('type', value)}
          placeholder="Select type"
        />
        
        <Select
          options={industryOptions}
          value={filters?.industry}
          onChange={(value) => onFilterChange('industry', value)}
          placeholder="Select industry"
        />
      </div>
      <div className="flex justify-end">
        <Button
          variant="ghost"
          size="sm"
          iconName="X"
          iconPosition="left"
          onClick={onReset}
        >
          Clear Filters
        </Button>
      </div>
    </div>
  );
};

export default FilterSection;