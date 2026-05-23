import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CTASection = () => {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-primary to-accent">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-white/20 text-white">
            <Icon name="Rocket" size={20} />
            <span className="text-sm font-medium">Start Your Transformation</span>
          </div>

          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
            Ready to Write Your Success Story?
          </h2>

          <p className="text-lg lg:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join 150+ organizations that have transformed their operations with Vigno. Let's discuss how we can help you achieve similar results.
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
              className="bg-white/10 border-white/30 text-white hover:bg-white/20"
            >
              Download Case Study PDF
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-white/20">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                <Icon name="Clock" size={32} color="white" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">24-48h</div>
              <div className="text-white/80">Initial Response Time</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                <Icon name="Users" size={32} color="white" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">150+</div>
              <div className="text-white/80">Expert Consultants</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                <Icon name="Award" size={32} color="white" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">98%</div>
              <div className="text-white/80">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;