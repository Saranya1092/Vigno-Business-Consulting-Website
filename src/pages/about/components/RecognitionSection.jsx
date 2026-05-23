import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const RecognitionSection = () => {
  const awards = [
  {
    id: 1,
    title: "Best IT Consulting Firm 2024",
    organization: "Tech Excellence Awards",
    year: "2024",
    icon: "Award",
    description: "Recognized for outstanding client satisfaction and innovative solutions delivery"
  },
  {
    id: 2,
    title: "Top Cloud Partner",
    organization: "AWS Partner Network",
    year: "2023",
    icon: "Cloud",
    description: "Premier consulting partner with proven expertise in cloud transformation"
  },
  {
    id: 3,
    title: "Healthcare Innovation Leader",
    organization: "HIMSS",
    year: "2023",
    icon: "Heart",
    description: "Leading healthcare technology transformation with HIPAA-compliant solutions"
  },
  {
    id: 4,
    title: "Best Workplace Culture",
    organization: "Great Place to Work",
    year: "2024",
    icon: "Users",
    description: "Certified for exceptional employee satisfaction and workplace environment"
  }];


  const certifications = [
  {
    id: 1,
    name: "AWS Premier Partner",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_155b69cf7-1764671097554.png",
    logoAlt: "AWS Amazon Web Services official partner certification badge with orange and white cloud logo on dark background"
  },
  {
    id: 2,
    name: "Microsoft Gold Partner",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_13acf3c43-1764642423782.png",
    logoAlt: "Microsoft Gold Partner certification emblem with blue and silver Microsoft logo and partner designation"
  },
  {
    id: 3,
    name: "Google Cloud Partner",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1a75c7075-1764662672928.png",
    logoAlt: "Google Cloud Platform partner badge with colorful Google logo and cloud certification designation"
  },
  {
    id: 4,
    name: "SOC 2 Type II Certified",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1a8098a6b-1764655584180.png",
    logoAlt: "SOC 2 Type II compliance certification seal with security shield icon and AICPA verification mark"
  },
  {
    id: 5,
    name: "ISO 27001 Certified",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_195489c66-1764667420316.png",
    logoAlt: "ISO 27001 information security management certification badge with international standards organization logo"
  },
  {
    id: 6,
    name: "HIPAA Compliant",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_187c32f31-1764673548953.png",
    logoAlt: "HIPAA compliance certification badge with healthcare privacy shield and US Department of Health seal"
  }];


  const mediaFeatures = [
  {
    id: 1,
    publication: "TechCrunch",
    title: "How Vigno is Transforming Enterprise Cloud Adoption",
    date: "November 2024",
    url: "#"
  },
  {
    id: 2,
    publication: "Forbes Technology",
    title: "The Future of Healthcare IT: Insights from Industry Leaders",
    date: "October 2024",
    url: "#"
  },
  {
    id: 3,
    publication: "CIO Magazine",
    title: "Digital Transformation Success Stories from the Field",
    date: "September 2024",
    url: "#"
  },
  {
    id: 4,
    publication: "Healthcare IT News",
    title: "Innovative Approaches to HIPAA-Compliant Cloud Solutions",
    date: "August 2024",
    url: "#"
  }];


  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-conversion-accent/10 rounded-full mb-4">
            <Icon name="Trophy" size={20} color="var(--color-conversion-accent)" />
            <span className="text-sm font-medium" style={{ color: 'var(--color-conversion-accent)' }}>Recognition</span>
          </div>
          
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Industry Recognition & Certifications
          </h2>
          
          <p className="text-lg text-muted-foreground">
            Our commitment to excellence is validated by industry-leading certifications and recognition from trusted organizations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {awards?.map((award) =>
          <div
            key={award?.id}
            className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">

              <div className="flex items-center justify-center w-14 h-14 rounded-lg bg-primary/10 mb-4">
                <Icon name={award?.icon} size={28} color="var(--color-primary)" />
              </div>
              
              <div className="text-sm font-medium text-primary mb-2">
                {award?.year}
              </div>
              
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {award?.title}
              </h3>
              
              <p className="text-sm text-muted-foreground mb-3">
                {award?.organization}
              </p>
              
              <p className="text-xs text-muted-foreground leading-relaxed">
                {award?.description}
              </p>
            </div>
          )}
        </div>

        <div className="bg-muted/30 rounded-2xl p-8 lg:p-12 mb-16">
          <h3 className="text-2xl lg:text-3xl font-bold text-foreground text-center mb-8">
            Trusted Certifications & Partnerships
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {certifications?.map((cert) =>
            <div
              key={cert?.id}
              className="bg-card border border-border rounded-lg p-4 flex flex-col items-center justify-center hover:shadow-md transition-all duration-300 hover:-translate-y-1">

                <div className="w-20 h-20 mb-3 flex items-center justify-center overflow-hidden rounded-lg">
                  <Image
                  src={cert?.logo}
                  alt={cert?.logoAlt}
                  className="w-full h-full object-contain" />

                </div>
                <p className="text-xs text-center text-muted-foreground font-medium">
                  {cert?.name}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl lg:text-3xl font-bold text-foreground text-center mb-8">
            Featured in Leading Publications
          </h3>
          
          <div className="space-y-4">
            {mediaFeatures?.map((feature) =>
            <a
              key={feature?.id}
              href={feature?.url}
              className="block bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-x-2 group">

                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Icon name="Newspaper" size={20} color="var(--color-primary)" />
                      <span className="text-sm font-medium text-primary">
                        {feature?.publication}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {feature?.date}
                      </span>
                    </div>
                    
                    <h4 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {feature?.title}
                    </h4>
                  </div>
                  
                  <Icon
                  name="ExternalLink"
                  size={20}
                  color="var(--color-muted-foreground)"
                  className="flex-shrink-0 group-hover:translate-x-1 transition-transform" />

                </div>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>);

};

export default RecognitionSection;