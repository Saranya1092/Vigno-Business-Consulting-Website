import React from 'react';
import Icon from '../../../components/AppIcon';

const ImplementationTimeline = () => {
  const phases = [
    {
      phase: "Discovery & Assessment",
      duration: "2-4 weeks",
      icon: "Search",
      activities: [
        "Current infrastructure analysis",
        "Business requirements gathering",
        "Technology stack evaluation",
        "Risk assessment and compliance review"
      ]
    },
    {
      phase: "Planning & Design",
      duration: "3-6 weeks",
      icon: "FileText",
      activities: [
        "Solution architecture design",
        "Implementation roadmap creation",
        "Resource allocation planning",
        "Security and compliance framework"
      ]
    },
    {
      phase: "Development & Configuration",
      duration: "8-12 weeks",
      icon: "Code",
      activities: [
        "System setup and configuration",
        "Custom development work",
        "Integration with existing systems",
        "Quality assurance testing"
      ]
    },
    {
      phase: "Deployment & Migration",
      duration: "4-6 weeks",
      icon: "Upload",
      activities: [
        "Phased rollout execution",
        "Data migration and validation",
        "User acceptance testing",
        "Performance optimization"
      ]
    },
    {
      phase: "Training & Support",
      duration: "2-4 weeks",
      icon: "Users",
      activities: [
        "End-user training sessions",
        "Administrator training",
        "Documentation delivery",
        "Ongoing support setup"
      ]
    },
    {
      phase: "Optimization & Scale",
      duration: "Ongoing",
      icon: "TrendingUp",
      activities: [
        "Performance monitoring",
        "Continuous improvement",
        "Feature enhancements",
        "Scalability planning"
      ]
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              <Icon name="Clock" size={16} />
              <span>Implementation Process</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Your Journey to Digital Transformation
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A structured, proven approach to implementing enterprise technology solutions with minimal disruption
            </p>
          </div>
          
          <div className="relative">
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border transform -translate-x-1/2"></div>
            
            <div className="space-y-8">
              {phases?.map((phase, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                    <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Icon name={phase?.icon} size={24} color="var(--color-primary)" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-foreground mb-1">{phase?.phase}</h3>
                          <p className="text-sm text-accent font-medium">{phase?.duration}</p>
                        </div>
                      </div>
                      
                      <ul className="space-y-2">
                        {phase?.activities?.map((activity, actIndex) => (
                          <li key={actIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <Icon name="Check" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="hidden lg:flex absolute left-1/2 w-8 h-8 bg-primary rounded-full border-4 border-background transform -translate-x-1/2 items-center justify-center">
                    <span className="text-xs font-bold text-primary-foreground">{index + 1}</span>
                  </div>
                  
                  <div className="hidden lg:block w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              <Icon name="Calendar" size={20} />
              Discuss Your Timeline
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImplementationTimeline;