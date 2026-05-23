import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SuccessMetrics = () => {
  const caseStudies = [
  {
    id: 1,
    company: "Global Banking Corp",
    industry: "Financial Services",
    image: "https://images.unsplash.com/photo-1721240608299-cdf5ee26c235",
    imageAlt: "Modern glass and steel banking headquarters building with reflective windows against blue sky in urban financial district",
    challenge: "Legacy infrastructure causing 30% operational inefficiency",
    solution: "Cloud migration with AI-powered automation",
    results: [
    { metric: "40%", label: "Cost Reduction", icon: "TrendingDown" },
    { metric: "99.9%", label: "System Uptime", icon: "CheckCircle" },
    { metric: "60%", label: "Faster Processing", icon: "Zap" }],

    testimonial: "Vigno transformed our entire technology infrastructure. The results exceeded our expectations, and their team's expertise was invaluable throughout the process.",
    author: "Sarah Johnson",
    position: "CTO, Global Banking Corp",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_12474730f-1763296027036.png",
    avatarAlt: "Professional headshot of Sarah Johnson, female executive with shoulder-length brown hair wearing navy blue business suit"
  },
  {
    id: 2,
    company: "HealthCare Plus",
    industry: "Healthcare",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1cff923d8-1764722656932.png",
    imageAlt: "Modern medical laboratory with advanced diagnostic equipment and clean white surfaces with healthcare professionals in background",
    challenge: "Patient data security and HIPAA compliance concerns",
    solution: "Enterprise security implementation with compliance automation",
    results: [
    { metric: "100%", label: "HIPAA Compliance", icon: "Shield" },
    { metric: "35%", label: "Better Patient Outcomes", icon: "Heart" },
    { metric: "50%", label: "Reduced Data Breaches", icon: "Lock" }],

    testimonial: "The security solutions implemented by Vigno gave us complete peace of mind. Our patient data is now more secure than ever, and compliance reporting is automated.",
    author: "Dr. Michael Chen",
    position: "Chief Medical Officer, HealthCare Plus",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_126a6b0dc-1763300720152.png",
    avatarAlt: "Professional headshot of Dr. Michael Chen, Asian male doctor with short black hair wearing white medical coat and stethoscope"
  },
  {
    id: 3,
    company: "Manufacturing Pro",
    industry: "Manufacturing",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_18bc52f33-1764668468774.png",
    imageAlt: "Advanced manufacturing facility floor with robotic arms and automated assembly lines with blue industrial lighting",
    challenge: "Production downtime costing $2M annually",
    solution: "IoT sensors with predictive maintenance AI",
    results: [
    { metric: "50%", label: "Efficiency Increase", icon: "TrendingUp" },
    { metric: "70%", label: "Downtime Reduction", icon: "Activity" },
    { metric: "$3M", label: "Annual Savings", icon: "DollarSign" }],

    testimonial: "The IoT implementation revolutionized our operations. We can now predict equipment failures before they happen, saving millions in downtime costs.",
    author: "Robert Martinez",
    position: "Operations Director, Manufacturing Pro",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_17c31c353-1763294749604.png",
    avatarAlt: "Professional headshot of Robert Martinez, Hispanic male executive with gray hair wearing dark gray suit and blue tie"
  }];


  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Proven Results Across Industries
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real transformations delivering measurable business impact
          </p>
        </div>

        <div className="space-y-12">
          {caseStudies?.map((study, index) =>
          <div
            key={study?.id}
            className={`bg-card rounded-2xl border border-border overflow-hidden hover:shadow-2xl transition-all ${
            index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex flex-col lg:flex`
            }>

              <div className="lg:w-1/2 relative overflow-hidden h-64 lg:h-auto">
                <Image
                src={study?.image}
                alt={study?.imageAlt}
                className="w-full h-full object-cover" />

                <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-semibold">
                  {study?.industry}
                </div>
              </div>

              <div className="lg:w-1/2 p-8 lg:p-12">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {study?.company}
                </h3>

                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground mb-2">Challenge:</p>
                    <p className="text-foreground">{study?.challenge}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground mb-2">Solution:</p>
                    <p className="text-foreground">{study?.solution}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  {study?.results?.map((result, idx) =>
                <div key={idx} className="text-center p-4 bg-background rounded-lg border border-border">
                      <div className="flex justify-center mb-2">
                        <Icon name={result?.icon} size={24} color="var(--color-primary)" />
                      </div>
                      <p className="text-2xl font-bold text-primary mb-1">{result?.metric}</p>
                      <p className="text-xs text-muted-foreground">{result?.label}</p>
                    </div>
                )}
                </div>

                <div className="bg-muted/50 p-6 rounded-lg border-l-4 border-primary">
                  <p className="text-foreground italic mb-4">"{study?.testimonial}"</p>
                  <div className="flex items-center gap-3">
                    <Image
                    src={study?.avatar}
                    alt={study?.avatarAlt}
                    className="w-12 h-12 rounded-full object-cover" />

                    <div>
                      <p className="font-semibold text-foreground">{study?.author}</p>
                      <p className="text-sm text-muted-foreground">{study?.position}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-6">
            Want to see how we can transform your business?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              <Icon name="FileText" size={20} />
              <span>View All Case Studies</span>
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-card text-foreground border border-border rounded-lg font-medium hover:border-primary/50 transition-colors">
              <Icon name="Download" size={20} />
              <span>Download Success Stories</span>
            </button>
          </div>
        </div>
      </div>
    </section>);

};

export default SuccessMetrics;