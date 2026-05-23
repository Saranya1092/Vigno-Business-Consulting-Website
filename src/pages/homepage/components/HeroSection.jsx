import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      id: 1,
      industry: "Financial Services",
      title: "Transform Banking Operations with Secure Cloud Solutions",
      description: "Reduce operational costs by 40% while maintaining regulatory compliance across all financial operations",
      stat: "40% Cost Reduction",
      icon: "Building2"
    },
    {
      id: 2,
      industry: "Healthcare",
      title: "Modernize Patient Care Through Digital Innovation",
      description: "Improve patient outcomes by 35% with integrated healthcare technology solutions",
      stat: "35% Better Outcomes",
      icon: "Heart"
    },
    {
      id: 3,
      industry: "Manufacturing",
      title: "Optimize Production with Smart Factory Solutions",
      description: "Increase manufacturing efficiency by 50% through IoT and automation integration",
      stat: "50% Efficiency Gain",
      icon: "Factory"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides?.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleSlideChange = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="container mx-auto px-4 py-24 lg:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
              <Icon name={heroSlides?.[currentSlide]?.icon} size={20} color="var(--color-primary)" />
              <span className="text-sm font-medium text-primary">
                {heroSlides?.[currentSlide]?.industry}
              </span>
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
              {heroSlides?.[currentSlide]?.title}
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed">
              {heroSlides?.[currentSlide]?.description}
            </p>

            <div className="flex items-center gap-4 p-6 bg-card rounded-lg border border-border">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-success/10">
                <Icon name="TrendingUp" size={24} color="var(--color-success)" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {heroSlides?.[currentSlide]?.stat}
                </p>
                <p className="text-sm text-muted-foreground">Average Client Results</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="default" 
                size="lg"
                iconName="Calendar"
                iconPosition="left"
              >
                Schedule Consultation
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                iconName="PlayCircle"
                iconPosition="left"
              >
                Watch Demo
              </Button>
            </div>

            <div className="flex items-center gap-3">
              {heroSlides?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleSlideChange(index)}
                  className={`h-2 rounded-full transition-all ${
                    currentSlide === index 
                      ? 'w-8 bg-primary' :'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative w-full h-[500px] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 p-8">
              <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-card/80 backdrop-blur-sm p-6 rounded-xl border border-border">
                    <Icon name="Shield" size={32} color="var(--color-primary)" />
                    <p className="mt-4 font-semibold text-foreground">Enterprise Security</p>
                    <p className="text-sm text-muted-foreground mt-2">ISO 27001 Certified</p>
                  </div>
                  <div className="bg-card/80 backdrop-blur-sm p-6 rounded-xl border border-border">
                    <Icon name="Zap" size={32} color="var(--color-accent)" />
                    <p className="mt-4 font-semibold text-foreground">Fast Deployment</p>
                    <p className="text-sm text-muted-foreground mt-2">30-Day Implementation</p>
                  </div>
                </div>
                <div className="bg-card/80 backdrop-blur-sm p-6 rounded-xl border border-border">
                  <div className="flex items-center justify-between mb-4">
                    <p className="font-semibold text-foreground">System Performance</p>
                    <span className="text-success text-sm font-medium">+99.9% Uptime</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full w-[95%] bg-success rounded-full"></div>
                      </div>
                      <span className="text-sm text-muted-foreground">95%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;