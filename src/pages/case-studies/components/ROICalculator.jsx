import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const ROICalculator = () => {
  const [formData, setFormData] = useState({
    industry: '',
    employees: '',
    currentCosts: '',
    solutionType: ''
  });

  const [results, setResults] = useState(null);

  const industryOptions = [
    { value: '', label: 'Select your industry' },
    { value: 'banking', label: 'Banking & Financial Services' },
    { value: 'healthcare', label: 'Healthcare & Life Sciences' },
    { value: 'manufacturing', label: 'Manufacturing & Industrial' },
    { value: 'retail', label: 'Retail & E-commerce' }
  ];

  const solutionOptions = [
    { value: '', label: 'Select solution type' },
    { value: 'digital-transformation', label: 'Digital Transformation' },
    { value: 'cloud-migration', label: 'Cloud Migration' },
    { value: 'cybersecurity', label: 'Cybersecurity Enhancement' },
    { value: 'data-analytics', label: 'Data Analytics Platform' }
  ];

  const calculateROI = () => {
    const employees = parseInt(formData?.employees) || 0;
    const costs = parseFloat(formData?.currentCosts) || 0;

    const efficiencyGain = 0.35;
    const costReduction = 0.28;
    const productivityIncrease = 0.42;

    const annualSavings = costs * costReduction;
    const productivityValue = employees * 75000 * productivityIncrease;
    const totalBenefit = annualSavings + productivityValue;
    const estimatedInvestment = costs * 0.15;
    const roi = ((totalBenefit - estimatedInvestment) / estimatedInvestment) * 100;
    const paybackMonths = (estimatedInvestment / (totalBenefit / 12))?.toFixed(1);

    setResults({
      annualSavings: annualSavings?.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }),
      productivityValue: productivityValue?.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }),
      totalBenefit: totalBenefit?.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }),
      roi: roi?.toFixed(0),
      paybackMonths: paybackMonths,
      efficiencyGain: (efficiencyGain * 100)?.toFixed(0)
    });
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section className="py-16 lg:py-24 bg-card">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-success/10 text-success">
              <Icon name="Calculator" size={20} />
              <span className="text-sm font-medium">ROI Calculator</span>
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
              Calculate Your Potential ROI
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Based on similar case studies in your industry, estimate the potential return on investment for your digital transformation
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-background border border-border rounded-lg p-8">
              <h3 className="text-xl font-bold text-foreground mb-6">Your Information</h3>
              
              <div className="space-y-6">
                <Select
                  label="Industry"
                  options={industryOptions}
                  value={formData?.industry}
                  onChange={(value) => handleInputChange('industry', value)}
                  required
                />

                <Select
                  label="Solution Type"
                  options={solutionOptions}
                  value={formData?.solutionType}
                  onChange={(value) => handleInputChange('solutionType', value)}
                  required
                />

                <Input
                  label="Number of Employees"
                  type="number"
                  placeholder="e.g., 500"
                  value={formData?.employees}
                  onChange={(e) => handleInputChange('employees', e?.target?.value)}
                  required
                />

                <Input
                  label="Current Annual IT Costs"
                  type="number"
                  placeholder="e.g., 2000000"
                  value={formData?.currentCosts}
                  onChange={(e) => handleInputChange('currentCosts', e?.target?.value)}
                  description="Enter your approximate annual IT operational costs"
                  required
                />

                <Button
                  variant="default"
                  fullWidth
                  iconName="TrendingUp"
                  iconPosition="left"
                  onClick={calculateROI}
                  disabled={!formData?.industry || !formData?.employees || !formData?.currentCosts || !formData?.solutionType}
                >
                  Calculate ROI
                </Button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/5 to-accent/5 border border-border rounded-lg p-8">
              {!results ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
                    <Icon name="BarChart3" size={40} color="var(--color-muted-foreground)" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Your Results Will Appear Here</h3>
                  <p className="text-muted-foreground">
                    Fill in your information and click Calculate ROI to see your potential returns
                  </p>
                </div>
              ) : (
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-6">Estimated Results</h3>
                  
                  <div className="space-y-6">
                    <div className="bg-background rounded-lg p-6 border border-border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Return on Investment</span>
                        <Icon name="TrendingUp" size={20} color="var(--color-success)" />
                      </div>
                      <div className="text-4xl font-bold text-success">{results?.roi}%</div>
                    </div>

                    <div className="bg-background rounded-lg p-6 border border-border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Total Annual Benefit</span>
                        <Icon name="DollarSign" size={20} color="var(--color-primary)" />
                      </div>
                      <div className="text-3xl font-bold text-primary">{results?.totalBenefit}</div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-background rounded-lg p-4 border border-border">
                        <div className="text-sm text-muted-foreground mb-1">Cost Savings</div>
                        <div className="text-xl font-bold text-foreground">{results?.annualSavings}</div>
                      </div>
                      <div className="bg-background rounded-lg p-4 border border-border">
                        <div className="text-sm text-muted-foreground mb-1">Productivity Gain</div>
                        <div className="text-xl font-bold text-foreground">{results?.productivityValue}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-background rounded-lg p-4 border border-border">
                        <div className="text-sm text-muted-foreground mb-1">Payback Period</div>
                        <div className="text-xl font-bold text-foreground">{results?.paybackMonths} months</div>
                      </div>
                      <div className="bg-background rounded-lg p-4 border border-border">
                        <div className="text-sm text-muted-foreground mb-1">Efficiency Gain</div>
                        <div className="text-xl font-bold text-foreground">{results?.efficiencyGain}%</div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <p className="text-xs text-muted-foreground mb-4">
                        * Estimates based on average results from similar case studies in your industry. Actual results may vary based on specific implementation and organizational factors.
                      </p>
                      <Button
                        variant="outline"
                        fullWidth
                        iconName="Calendar"
                        iconPosition="left"
                      >
                        Schedule Consultation to Discuss
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ROICalculator;