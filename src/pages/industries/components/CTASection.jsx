import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CTASection = () => {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-primary via-primary/90 to-accent">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium">
            <Icon name="Zap" size={16} />
            <span>Ready to Transform Your Industry?</span>
          </div>

          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
            Let's Build Your Technology Roadmap Together
          </h2>

          <p className="text-lg lg:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Schedule a consultation with our industry experts to discuss your specific challenges and discover tailored solutions that drive measurable results.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button
              variant="secondary"
              size="lg"
              iconName="Calendar"
              iconPosition="left"
            >
              Schedule Free Consultation
            </Button>
            <Button
              variant="outline"
              size="lg"
              iconName="Download"
              iconPosition="left"
              className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20"
            >
              Download Industry Guide
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
              <Icon name="Clock" size={32} color="white" className="mx-auto mb-3" />
              <div className="text-2xl font-bold text-white mb-2">30 Min</div>
              <div className="text-sm text-white/80">Free Consultation</div>
            </div>

            <div className="p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
              <Icon name="Users" size={32} color="white" className="mx-auto mb-3" />
              <div className="text-2xl font-bold text-white mb-2">Expert Team</div>
              <div className="text-sm text-white/80">Industry Specialists</div>
            </div>

            <div className="p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
              <Icon name="FileText" size={32} color="white" className="mx-auto mb-3" />
              <div className="text-2xl font-bold text-white mb-2">Custom Plan</div>
              <div className="text-sm text-white/80">Tailored Solutions</div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/20">
            <p className="text-white/80 mb-4">Trusted by leading organizations worldwide</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-80">
              <div className="text-white font-semibold">Fortune 500 Companies</div>
              <div className="w-px h-6 bg-white/30" />
              <div className="text-white font-semibold">Healthcare Leaders</div>
              <div className="w-px h-6 bg-white/30" />
              <div className="text-white font-semibold">Manufacturing Giants</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;