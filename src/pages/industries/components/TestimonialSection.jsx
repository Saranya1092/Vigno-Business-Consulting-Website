import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';


const TestimonialSection = () => {
  const testimonials = [
  {
    id: 1,
    quote: "Vigno\'s deep understanding of banking regulations and technology transformed our digital banking platform. Their expertise in PCI DSS compliance and secure cloud architecture gave us confidence throughout the entire migration process.",
    author: "Sarah Mitchell",
    role: "Chief Technology Officer",
    company: "First National Bank",
    industry: "Banking",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_141b6fda2-1763295319855.png",
    avatarAlt: "Professional headshot of Sarah Mitchell, woman with shoulder-length brown hair wearing navy business suit with confident smile",
    results: [
    { metric: "99.9%", label: "Uptime" },
    { metric: "40%", label: "Cost Reduction" },
    { metric: "3x", label: "Faster Processing" }]

  },
  {
    id: 2,
    quote: "The healthcare compliance expertise Vigno brought to our EHR implementation was invaluable. They navigated HIPAA requirements seamlessly while delivering a system that improved patient care and operational efficiency.",
    author: "Dr. James Chen",
    role: "Chief Medical Information Officer",
    company: "Metropolitan Health System",
    industry: "Healthcare",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_105dc3373-1763300641627.png",
    avatarAlt: "Professional headshot of Dr. James Chen, Asian man with short black hair wearing white medical coat and glasses with warm smile",
    results: [
    { metric: "60%", label: "Faster Access" },
    { metric: "95%", label: "User Satisfaction" },
    { metric: "Zero", label: "Compliance Issues" }]

  },
  {
    id: 3,
    quote: "Vigno's Industry 4.0 implementation transformed our manufacturing operations. Their understanding of IEC 62443 standards and industrial IoT security gave us a competitive edge while maintaining the highest safety standards.",
    author: "Michael Rodriguez",
    role: "VP of Operations",
    company: "Advanced Manufacturing Corp",
    industry: "Manufacturing",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1432bafcd-1763299943485.png",
    avatarAlt: "Professional headshot of Michael Rodriguez, Hispanic man with short dark hair wearing blue button-down shirt in industrial setting",
    results: [
    { metric: "35%", label: "Efficiency Gain" },
    { metric: "50%", label: "Reduced Downtime" },
    { metric: "$2.4M", label: "Annual Savings" }]

  }];


  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-success/10 text-success text-sm font-medium">
            <Icon name="Star" size={16} />
            <span>Client Success Stories</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg text-muted-foreground">
            See how organizations across banking, healthcare, and manufacturing have transformed their operations with Vigno's industry-specific expertise.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials?.map((testimonial) =>
          <div key={testimonial?.id} className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)]?.map((_, i) =>
              <Icon key={i} name="Star" size={16} color="var(--color-warning)" fill="var(--color-warning)" />
              )}
              </div>

              <blockquote className="text-foreground mb-6 leading-relaxed">
                "{testimonial?.quote}"
              </blockquote>

              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
                <Image
                src={testimonial?.avatar}
                alt={testimonial?.avatarAlt}
                className="w-12 h-12 rounded-full object-cover" />

                <div>
                  <div className="font-semibold text-foreground">{testimonial?.author}</div>
                  <div className="text-sm text-muted-foreground">{testimonial?.role}</div>
                  <div className="text-sm text-muted-foreground">{testimonial?.company}</div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Icon name="Building2" size={16} color="var(--color-primary)" />
                  <span className="font-medium text-foreground">{testimonial?.industry}</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {testimonial?.results?.map((result, idx) =>
                <div key={idx} className="text-center p-2 bg-muted rounded-lg">
                      <div className="text-lg font-bold text-primary">{result?.metric}</div>
                      <div className="text-xs text-muted-foreground">{result?.label}</div>
                    </div>
                )}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-6">
            Join 200+ enterprise clients who trust Vigno for their technology transformation
          </p>
          <Button
            variant="default"
            iconName="ArrowRight"
            iconPosition="right">

            View All Success Stories
          </Button>
        </div>
      </div>
    </section>);

};

export default TestimonialSection;