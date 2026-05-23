import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const InteractiveTool = ({ tool }) => {
  const [inputs, setInputs] = useState({});
  const [result, setResult] = useState(null);

  const handleInputChange = (field, value) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  const calculateROI = () => {
    const currentCost = parseFloat(inputs?.currentCost) || 0;
    const proposedCost = parseFloat(inputs?.proposedCost) || 0;
    const efficiency = parseFloat(inputs?.efficiency) || 0;
    
    const savings = currentCost - proposedCost;
    const efficiencyGain = (currentCost * efficiency) / 100;
    const totalBenefit = savings + efficiencyGain;
    const roi = ((totalBenefit / proposedCost) * 100)?.toFixed(2);
    const paybackMonths = (proposedCost / (totalBenefit / 12))?.toFixed(1);
    
    setResult({
      annualSavings: savings?.toFixed(2),
      efficiencyGain: efficiencyGain?.toFixed(2),
      totalBenefit: totalBenefit?.toFixed(2),
      roi: roi,
      paybackPeriod: paybackMonths
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-accent/10 rounded-lg">
          <Icon name={tool?.icon} size={24} color="var(--color-accent)" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-foreground">{tool?.title}</h3>
          <p className="text-sm text-muted-foreground">{tool?.description}</p>
        </div>
      </div>
      <div className="space-y-4 mb-6">
        <Input
          label="Current Annual IT Cost ($)"
          type="number"
          placeholder="100000"
          value={inputs?.currentCost || ''}
          onChange={(e) => handleInputChange('currentCost', e?.target?.value)}
        />
        
        <Input
          label="Proposed Solution Cost ($)"
          type="number"
          placeholder="75000"
          value={inputs?.proposedCost || ''}
          onChange={(e) => handleInputChange('proposedCost', e?.target?.value)}
        />
        
        <Input
          label="Expected Efficiency Improvement (%)"
          type="number"
          placeholder="25"
          value={inputs?.efficiency || ''}
          onChange={(e) => handleInputChange('efficiency', e?.target?.value)}
        />
        
        <Select
          label="Industry Sector"
          options={[
            { value: 'financial', label: 'Financial Services' },
            { value: 'healthcare', label: 'Healthcare' },
            { value: 'manufacturing', label: 'Manufacturing' },
            { value: 'retail', label: 'Retail' }
          ]}
          value={inputs?.industry || ''}
          onChange={(value) => handleInputChange('industry', value)}
          placeholder="Select your industry"
        />
      </div>
      <Button
        variant="default"
        fullWidth
        iconName="Calculator"
        iconPosition="left"
        onClick={calculateROI}
      >
        Calculate ROI
      </Button>
      {result && (
        <div className="mt-6 p-6 bg-primary/5 border border-primary/20 rounded-lg">
          <h4 className="text-lg font-semibold text-foreground mb-4">Your ROI Analysis</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Annual Savings</p>
              <p className="text-2xl font-bold text-success">${result?.annualSavings}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Efficiency Gain</p>
              <p className="text-2xl font-bold text-accent">${result?.efficiencyGain}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Annual Benefit</p>
              <p className="text-2xl font-bold text-primary">${result?.totalBenefit}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">ROI</p>
              <p className="text-2xl font-bold text-foreground">{result?.roi}%</p>
            </div>
            <div className="col-span-2">
              <p className="text-sm text-muted-foreground mb-1">Payback Period</p>
              <p className="text-2xl font-bold text-foreground">{result?.paybackPeriod} months</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InteractiveTool;