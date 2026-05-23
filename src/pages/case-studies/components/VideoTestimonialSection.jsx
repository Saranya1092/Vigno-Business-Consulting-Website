import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const VideoTestimonialSection = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  const testimonials = [
  {
    id: 1,
    clientName: "Sarah Mitchell",
    position: "CTO, First National Bank",
    company: "First National Bank",
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_10277c8a6-1764882025817.png",
    thumbnailAlt: "Professional woman executive in business attire sitting in modern office with glass windows and city skyline background",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1b43e8b7f-1763295504724.png",
    avatarAlt: "Professional headshot of Caucasian woman with shoulder-length brown hair wearing navy blazer and white blouse",
    quote: "Vigno's digital transformation strategy reduced our operational costs by 45% while improving customer satisfaction scores by 62%. Their expertise in banking compliance was invaluable.",
    videoUrl: "https://example.com/video1.mp4",
    results: ["45% Cost Reduction", "62% Customer Satisfaction", "99.9% Uptime"]
  },
  {
    id: 2,
    clientName: "Dr. James Rodriguez",
    position: "Chief Medical Officer, HealthCare Plus",
    company: "HealthCare Plus",
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_14c968347-1764642437513.png",
    thumbnailAlt: "Medical professional in white coat standing in modern hospital corridor with medical equipment and bright lighting",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1f147df5d-1763301649610.png",
    avatarAlt: "Professional headshot of Hispanic male doctor with short black hair wearing white medical coat and stethoscope",
    quote: "The cloud migration project was completed 3 months ahead of schedule. Patient data security improved dramatically, and our staff productivity increased by 38%.",
    videoUrl: "https://example.com/video2.mp4",
    results: ["3 Months Early", "38% Productivity", "Zero Breaches"]
  },
  {
    id: 3,
    clientName: "Michael Chen",
    position: "VP of Operations, TechManufacturing Inc",
    company: "TechManufacturing Inc",
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_1cdf81921-1764654292439.png",
    thumbnailAlt: "Industrial manufacturing facility with modern automated machinery and robotic systems on production floor",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1f32d7107-1763295912115.png",
    avatarAlt: "Professional headshot of Asian man with glasses wearing dark suit and blue tie in corporate setting",
    quote: "Vigno's IoT implementation transformed our manufacturing floor. We achieved 52% reduction in downtime and 67% improvement in predictive maintenance accuracy.",
    videoUrl: "https://example.com/video3.mp4",
    results: ["52% Less Downtime", "67% Accuracy", "$8.2M Savings"]
  }];


  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-muted/30 to-background">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-accent/10 text-accent">
            <Icon name="Video" size={20} />
            <span className="text-sm font-medium">Client Testimonials</span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Hear From Our Partners
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Industry leaders share their transformation journeys and the measurable impact of our partnership
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials?.map((testimonial) =>
          <div
            key={testimonial?.id}
            className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300">

              <div className="relative h-64 overflow-hidden cursor-pointer" onClick={() => setActiveVideo(testimonial?.id)}>
                <Image
                src={testimonial?.thumbnail}
                alt={testimonial?.thumbnailAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />

                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon name="Play" size={32} color="white" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-3">
                    <Image
                    src={testimonial?.avatar}
                    alt={testimonial?.avatarAlt}
                    className="w-12 h-12 rounded-full border-2 border-white object-cover" />

                    <div>
                      <div className="text-white font-semibold">{testimonial?.clientName}</div>
                      <div className="text-white/80 text-sm">{testimonial?.position}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Icon name="Quote" size={20} color="var(--color-primary)" />
                  <span className="text-sm font-medium text-primary">{testimonial?.company}</span>
                </div>

                <p className="text-muted-foreground mb-4 line-clamp-4">
                  {testimonial?.quote}
                </p>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                  {testimonial?.results?.map((result, index) =>
                <span
                  key={index}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-success/10 text-success">

                      {result}
                    </span>
                )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default VideoTestimonialSection;