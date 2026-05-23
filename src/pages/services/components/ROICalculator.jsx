import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ROICalculator = () => {
  const [formData, setFormData] = useState({
    currentCosts: "",
    employees: "",
    downtime: "",
    service: "cloud"
  });
  
  const [results, setResults] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const calculateROI = () => {
    const costs = parseFloat(formData?.currentCosts) || 0;
    const employees = parseInt(formData?.employees) || 0;
    const downtime = parseFloat(formData?.downtime) || 0;
    
    const savingsMultiplier = {
      cloud: 0.35,
      security: 0.40,
      analytics: 0.45,
      automation: 0.50
    };
    
    const multiplier = savingsMultiplier?.[formData?.service] || 0.35;
    const annualSavings = costs * multiplier;
    const productivityGain = employees * 2500;
    const downtimeReduction = downtime * 5000;
    const totalBenefit = annualSavings + productivityGain + downtimeReduction;
    const roi = ((totalBenefit / costs) * 100)?.toFixed(1);
    const paybackMonths = ((costs / totalBenefit) * 12)?.toFixed(1);
    
    setResults({
      annualSavings: annualSavings?.toFixed(0),
      productivityGain: productivityGain?.toFixed(0),
      downtimeReduction: downtimeReduction?.toFixed(0),
      totalBenefit: totalBenefit?.toFixed(0),
      roi,
      paybackMonths
    });
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 text-success text-sm font-medium mb-4">
              <Icon name="Calculator" size={16} />
              <span>ROI Calculator</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Calculate Your Potential Savings
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover how much your organization can save with our enterprise technology solutions
            </p>
          </div>
          
          <div className="bg-card border border-border rounded-xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Current Annual IT Costs ($)
                </label>
                <input
                  type="number"
                  name="currentCosts"
                  value={formData?.currentCosts}
                  onChange={handleInputChange}
                  placeholder="500000"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Number of Employees
                </label>
                <input
                  type="number"
                  name="employees"
                  value={formData?.employees}
                  onChange={handleInputChange}
                  placeholder="100"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Monthly Downtime Hours
                </label>
                <input
                  type="number"
                  name="downtime"
                  value={formData?.downtime}
                  onChange={handleInputChange}
                  placeholder="10"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Service Type
                </label>
                <select
                  name="service"
                  value={formData?.service}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="cloud">Cloud Solutions</option>
                  <option value="security">Cybersecurity</option>
                  <option value="analytics">Data Analytics</option>
                  <option value="automation">Process Automation</option>
                </select>
              </div>
            </div>
            
            <button
              onClick={calculateROI}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              <Icon name="Calculator" size={20} />
              Calculate ROI
            </button>
            
            {results && (
              <div className="mt-8 p-6 bg-success/5 border border-success/20 rounded-lg animate-fade-in">
                <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Icon name="TrendingUp" size={24} color="var(--color-success)" />
                  Your Projected Results
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  <div className="p-4 bg-card rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Annual Cost Savings</p>
                    <p className="text-2xl font-bold text-success">${parseInt(results?.annualSavings)?.toLocaleString()}</p>
                  </div>
                  
                  <div className="p-4 bg-card rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Productivity Gains</p>
                    <p className="text-2xl font-bold text-success">${parseInt(results?.productivityGain)?.toLocaleString()}</p>
                  </div>
                  
                  <div className="p-4 bg-card rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Downtime Reduction</p>
                    <p className="text-2xl font-bold text-success">${parseInt(results?.downtimeReduction)?.toLocaleString()}</p>
                  </div>
                  
                  <div className="p-4 bg-card rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Total Annual Benefit</p>
                    <p className="text-2xl font-bold text-primary">${parseInt(results?.totalBenefit)?.toLocaleString()}</p>
                  </div>
                  
                  <div className="p-4 bg-card rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">ROI Percentage</p>
                    <p className="text-2xl font-bold text-primary">{results?.roi}%</p>
                  </div>
                  
                  <div className="p-4 bg-card rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Payback Period</p>
                    <p className="text-2xl font-bold text-primary">{results?.paybackMonths} months</p>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                    <Icon name="Calendar" size={20} />
                    Schedule Consultation
                  </button>
                  <button className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 border border-border rounded-lg font-medium hover:bg-muted transition-colors">
                    <Icon name="Download" size={20} />
                    Download Report
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ROICalculator;