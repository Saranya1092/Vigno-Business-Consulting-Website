import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CultureSection = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  const cultureHighlights = [
  {
    id: 1,
    title: "Continuous Learning",
    description: "Annual $5,000 learning budget per employee for certifications, conferences, and courses",
    icon: "GraduationCap",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_17a80e87c-1764706018049.png",
    imageAlt: "Diverse group of professionals attending training workshop in modern conference room with large screens displaying technical diagrams and code",
    stats: "200+ certifications earned annually"
  },
  {
    id: 2,
    title: "Work-Life Balance",
    description: "Flexible remote work, unlimited PTO, and comprehensive wellness programs",
    icon: "Heart",
    image: "https://images.unsplash.com/photo-1651933312308-b602af40542e",
    imageAlt: "Happy employee working on laptop in comfortable home office with plants and natural lighting streaming through large windows",
    stats: "95% employee satisfaction rate"
  },
  {
    id: 3,
    title: "Innovation Time",
    description: "20% time for personal projects and exploration of emerging technologies",
    icon: "Lightbulb",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ac8c895a-1764761582414.png",
    imageAlt: "Team members collaborating around whiteboard filled with innovative ideas and technical sketches in bright creative workspace",
    stats: "15+ internal innovations launched"
  },
  {
    id: 4,
    title: "Diversity & Inclusion",
    description: "Committed to building diverse teams that reflect the communities we serve",
    icon: "Users",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_171170bd3-1764687877901.png",
    imageAlt: "Multicultural team of professionals from different ethnicities and backgrounds collaborating together in modern open office environment",
    stats: "45% diverse leadership"
  }];


  const videoTestimonials = [
  {
    id: 1,
    name: "Alex Martinez",
    role: "Senior Cloud Engineer",
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_1971f2b09-1763295177912.png",
    thumbnailAlt: "Hispanic male engineer with glasses smiling at camera in modern tech office with servers and equipment visible in background",
    quote: "The learning culture here is unmatched. I\'ve grown more in 2 years than my previous 5 years combined."
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Healthcare Solutions Lead",
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_12d8a4dd2-1763293606984.png",
    thumbnailAlt: "Indian woman with warm smile wearing professional attire in healthcare technology facility with medical monitoring systems",
    quote: "Vigno empowers us to make real impact. Every project feels meaningful and transformative."
  },
  {
    id: 3,
    name: "Jordan Lee",
    role: "DevOps Specialist",
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_1f56bb22a-1763294449449.png",
    thumbnailAlt: "Asian male professional with casual attire working on multiple monitors in collaborative tech workspace with team members",
    quote: "The work-life balance and flexibility here allow me to be my best self both professionally and personally."
  }];


  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-trust-builder/10 rounded-full mb-4">
            <Icon name="Sparkles" size={20} color="var(--color-trust-builder)" />
            <span className="text-sm font-medium" style={{ color: 'var(--color-trust-builder)' }}>Our Culture</span>
          </div>
          
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Where Innovation Meets Belonging
          </h2>
          
          <p className="text-lg text-muted-foreground">
            We've built a culture that celebrates growth, values diversity, and empowers every team member to make meaningful impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {cultureHighlights?.map((highlight) =>
          <div
            key={highlight?.id}
            className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300">

              <div className="relative h-48 overflow-hidden">
                <Image
                src={highlight?.image}
                alt={highlight?.imageAlt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />

                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent"></div>
                <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-background/80 backdrop-blur-sm rounded-lg">
                  <Icon name={highlight?.icon} size={18} color="var(--color-primary)" />
                  <span className="text-sm font-medium text-foreground">{highlight?.title}</span>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {highlight?.description}
                </p>
                
                <div className="flex items-center gap-2 text-sm font-medium text-primary">
                  <Icon name="TrendingUp" size={16} />
                  <span>{highlight?.stats}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl lg:text-3xl font-bold text-foreground text-center mb-8">
            Hear From Our Team
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {videoTestimonials?.map((video) =>
            <div
              key={video?.id}
              className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() => setActiveVideo(video?.id)}>

                <div className="relative h-56 overflow-hidden">
                  <Image
                  src={video?.thumbnail}
                  alt={video?.thumbnailAlt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />

                  <div className="absolute inset-0 bg-background/40 group-hover:bg-background/60 transition-colors duration-300 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon name="Play" size={28} color="white" />
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h4 className="text-lg font-semibold text-foreground mb-1">
                    {video?.name}
                  </h4>
                  <p className="text-sm text-primary font-medium mb-3">
                    {video?.role}
                  </p>
                  <p className="text-sm text-muted-foreground italic">
                    "{video?.quote}"
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

};

export default CultureSection;