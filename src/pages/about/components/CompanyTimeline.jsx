import React from 'react';
import Icon from '../../../components/AppIcon';

const CompanyTimeline = () => {
  const milestones = [
    {
      id: 1,
      year: "2010",
      title: "Foundation",
      description: "Vigno Inc. founded with a vision to democratize enterprise technology for mid-market organizations.",
      icon: "Rocket",
      color: "var(--color-primary)"
    },
    {
      id: 2,
      year: "2013",
      title: "Healthcare Expansion",
      description: "Launched dedicated healthcare practice, achieving HIPAA compliance certification and partnering with 15+ medical institutions.",
      icon: "Heart",
      color: "var(--color-success)"
    },
    {
      id: 3,
      year: "2016",
      title: "Financial Services Entry",
      description: "Established banking and fintech division, securing SOC 2 Type II certification and serving major financial institutions.",
      icon: "Building",
      color: "var(--color-accent)"
    },
    {
      id: 4,
      year: "2018",
      title: "Manufacturing Innovation",
      description: "Pioneered Industry 4.0 solutions, implementing IoT and smart manufacturing systems across 50+ production facilities.",
      icon: "Factory",
      color: "var(--color-warning)"
    },
    {
      id: 5,
      year: "2021",
      title: "Cloud Excellence",
      description: "Achieved AWS Premier Partner and Microsoft Gold Partner status, completing 200+ cloud migration projects.",
      icon: "Cloud",
      color: "var(--color-trust-builder)"
    },
    {
      id: 6,
      year: "2024",
      title: "AI & Innovation Lab",
      description: "Launched dedicated AI research division and innovation lab, focusing on enterprise-grade machine learning solutions.",
      icon: "Brain",
      color: "var(--color-conversion-accent)"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 rounded-full mb-4">
            <Icon name="TrendingUp" size={20} color="var(--color-success)" />
            <span className="text-sm font-medium text-success">Our Journey</span>
          </div>
          
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            15 Years of Innovation & Growth
          </h2>
          
          <p className="text-lg text-muted-foreground">
            From startup to industry leader—our evolution reflects our commitment to continuous improvement and client success.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-border"></div>
            
            {milestones?.map((milestone, index) => (
              <div 
                key={milestone?.id}
                className={`relative mb-12 lg:mb-16 ${
                  index % 2 === 0 ? 'lg:pr-1/2' : 'lg:pl-1/2 lg:text-right'
                }`}
              >
                <div className={`lg:absolute lg:top-0 ${
                  index % 2 === 0 ? 'lg:right-0 lg:pr-16' : 'lg:left-0 lg:pl-16'
                } lg:w-1/2`}>
                  <div className="bg-card border border-border rounded-xl p-6 lg:p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className={`flex items-center gap-4 mb-4 ${
                      index % 2 === 0 ? '' : 'lg:flex-row-reverse'
                    }`}>
                      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                        <Icon name={milestone?.icon} size={24} color={milestone?.color} />
                      </div>
                      
                      <div className={index % 2 === 0 ? '' : 'lg:text-right'}>
                        <div className="text-2xl font-bold text-primary mb-1">
                          {milestone?.year}
                        </div>
                        <h3 className="text-xl font-semibold text-foreground">
                          {milestone?.title}
                        </h3>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {milestone?.description}
                    </p>
                  </div>
                </div>

                <div className="hidden lg:block absolute left-1/2 top-6 transform -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyTimeline;