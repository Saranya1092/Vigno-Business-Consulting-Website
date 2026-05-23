import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const BenchmarkTool = () => {
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedMetric, setSelectedMetric] = useState('');

  const industryOptions = [
    { value: 'banking', label: 'Banking & Financial Services' },
    { value: 'healthcare', label: 'Healthcare & Life Sciences' },
    { value: 'manufacturing', label: 'Manufacturing & Industrial' }
  ];

  const metricOptions = [
    { value: 'digital-adoption', label: 'Digital Adoption Rate' },
    { value: 'cloud-migration', label: 'Cloud Migration Progress' },
    { value: 'security-maturity', label: 'Security Maturity Level' },
    { value: 'automation', label: 'Process Automation' }
  ];

  const benchmarkData = {
    banking: {
      'digital-adoption': { industry: 78, topPerformers: 92, yourScore: 0 },
      'cloud-migration': { industry: 65, topPerformers: 88, yourScore: 0 },
      'security-maturity': { industry: 82, topPerformers: 95, yourScore: 0 },
      'automation': { industry: 71, topPerformers: 89, yourScore: 0 }
    },
    healthcare: {
      'digital-adoption': { industry: 68, topPerformers: 85, yourScore: 0 },
      'cloud-migration': { industry: 58, topPerformers: 79, yourScore: 0 },
      'security-maturity': { industry: 88, topPerformers: 97, yourScore: 0 },
      'automation': { industry: 63, topPerformers: 81, yourScore: 0 }
    },
    manufacturing: {
      'digital-adoption': { industry: 72, topPerformers: 89, yourScore: 0 },
      'cloud-migration': { industry: 61, topPerformers: 83, yourScore: 0 },
      'security-maturity': { industry: 75, topPerformers: 91, yourScore: 0 },
      'automation': { industry: 79, topPerformers: 94, yourScore: 0 }
    }
  };

  const showResults = selectedIndustry && selectedMetric;
  const currentData = showResults ? benchmarkData?.[selectedIndustry]?.[selectedMetric] : null;

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="container px-4 mx-auto">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Icon name="BarChart3" size={16} />
              <span>Industry Benchmarking</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Compare Your Technology Maturity
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how your organization's technology adoption compares to industry averages and top performers in your sector.
            </p>
          </div>

          <div className="bg-card rounded-xl border border-border p-8 shadow-lg">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Select
                label="Select Your Industry"
                placeholder="Choose industry sector"
                options={industryOptions}
                value={selectedIndustry}
                onChange={setSelectedIndustry}
              />

              <Select
                label="Select Benchmark Metric"
                placeholder="Choose metric to compare"
                options={metricOptions}
                value={selectedMetric}
                onChange={setSelectedMetric}
                disabled={!selectedIndustry}
              />
            </div>

            {showResults && currentData && (
              <div className="space-y-6 animate-fade-in">
                <div className="p-6 bg-muted/50 rounded-lg">
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    Benchmark Comparison Results
                  </h3>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">Industry Average</span>
                        <span className="text-sm font-bold text-primary">{currentData?.industry}%</span>
                      </div>
                      <div className="h-3 bg-background rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full transition-all duration-500"
                          style={{ width: `${currentData?.industry}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">Top Performers</span>
                        <span className="text-sm font-bold text-success">{currentData?.topPerformers}%</span>
                      </div>
                      <div className="h-3 bg-background rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-success rounded-full transition-all duration-500"
                          style={{ width: `${currentData?.topPerformers}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon name="TrendingUp" size={20} color="var(--color-primary)" />
                      <span className="text-sm font-medium text-foreground">Gap to Close</span>
                    </div>
                    <div className="text-2xl font-bold text-primary">
                      {currentData?.topPerformers - currentData?.industry}%
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      To reach top performer level
                    </p>
                  </div>

                  <div className="p-4 bg-accent/5 rounded-lg border border-accent/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon name="Users" size={20} color="var(--color-accent)" />
                      <span className="text-sm font-medium text-foreground">Peer Comparison</span>
                    </div>
                    <div className="text-2xl font-bold text-accent">
                      {currentData?.industry > 70 ? 'Above' : 'Below'}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Industry median performance
                    </p>
                  </div>

                  <div className="p-4 bg-success/5 rounded-lg border border-success/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon name="Target" size={20} color="var(--color-success)" />
                      <span className="text-sm font-medium text-foreground">Improvement Potential</span>
                    </div>
                    <div className="text-2xl font-bold text-success">High</div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Based on sector analysis
                    </p>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border border-primary/20">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-background rounded-lg">
                      <Icon name="Lightbulb" size={24} color="var(--color-primary)" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground mb-2">
                        Recommended Next Steps
                      </h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Based on your benchmark results, we recommend scheduling a consultation to discuss tailored strategies for closing the performance gap and achieving top-performer status in your industry.
                      </p>
                      <Button
                        variant="default"
                        iconName="Calendar"
                        iconPosition="left"
                      >
                        Schedule Strategy Session
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {!showResults && (
              <div className="py-12 text-center">
                <Icon name="BarChart3" size={64} color="var(--color-muted-foreground)" className="mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">
                  Select your industry and metric to view benchmark comparison
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenchmarkTool;