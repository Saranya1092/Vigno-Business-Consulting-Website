import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const PeerConnectionSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    industry: '',
    interest: ''
  });

  const industryOptions = [
  { value: '', label: 'Select your industry' },
  { value: 'banking', label: 'Banking & Financial Services' },
  { value: 'healthcare', label: 'Healthcare & Life Sciences' },
  { value: 'manufacturing', label: 'Manufacturing & Industrial' },
  { value: 'retail', label: 'Retail & E-commerce' }];


  const interestOptions = [
  { value: '', label: 'What are you interested in?' },
  { value: 'case-study', label: 'Participating in Case Study' },
  { value: 'testimonial', label: 'Providing Testimonial' },
  { value: 'referral', label: 'Client Referral Program' },
  { value: 'peer-connect', label: 'Connect with Similar Organizations' }];


  const peerConnections = [
  {
    id: 1,
    name: "Jennifer Thompson",
    position: "VP of Technology",
    company: "Regional Bank Corp",
    industry: "Banking",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e6e945e2-1764866141793.png",
    imageAlt: "Professional headshot of Caucasian woman with blonde hair in gray business suit smiling at camera",
    challenge: "Cloud Migration",
    result: "Successfully migrated 200+ applications to cloud with zero downtime",
    availability: "Available for peer consultation"
  },
  {
    id: 2,
    name: "Robert Martinez",
    position: "CIO",
    company: "MedHealth Systems",
    industry: "Healthcare",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_14760cf8e-1763296171419.png",
    imageAlt: "Professional headshot of Hispanic man with short dark hair wearing navy suit and red tie",
    challenge: "HIPAA Compliance",
    result: "Achieved full compliance while reducing security costs by 35%",
    availability: "Open to sharing experiences"
  },
  {
    id: 3,
    name: "Lisa Anderson",
    position: "Director of Operations",
    company: "Advanced Manufacturing Co",
    industry: "Manufacturing",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_17cdc4ce1-1763297858042.png",
    imageAlt: "Professional headshot of African American woman with curly hair wearing white blouse and black blazer",
    challenge: "IoT Implementation",
    result: "Reduced production downtime by 52% through predictive maintenance",
    availability: "Happy to discuss implementation"
  }];


  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-accent/5 to-background">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-accent/10 text-accent">
            <Icon name="Users" size={20} />
            <span className="text-sm font-medium">Peer Connection Network</span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Connect With Similar Organizations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn from peers who have successfully navigated similar challenges in your industry
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {peerConnections?.map((peer) =>
          <div
            key={peer?.id}
            className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300">

              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <Image
                  src={peer?.image}
                  alt={peer?.imageAlt}
                  className="w-16 h-16 rounded-full object-cover" />

                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground">{peer?.name}</h3>
                    <p className="text-sm text-muted-foreground">{peer?.position}</p>
                    <p className="text-sm font-medium text-primary">{peer?.company}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2">
                    <Icon name="Building2" size={16} color="var(--color-muted-foreground)" />
                    <span className="text-sm text-muted-foreground">{peer?.industry}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Icon name="Target" size={16} color="var(--color-muted-foreground)" className="mt-1" />
                    <div>
                      <div className="text-sm font-medium text-foreground">Challenge:</div>
                      <div className="text-sm text-muted-foreground">{peer?.challenge}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Icon name="CheckCircle" size={16} color="var(--color-success)" className="mt-1" />
                    <div>
                      <div className="text-sm font-medium text-foreground">Result:</div>
                      <div className="text-sm text-muted-foreground">{peer?.result}</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-sm text-success mb-3">
                    <Icon name="CheckCircle" size={16} />
                    <span>{peer?.availability}</span>
                  </div>
                  <Button variant="outline" fullWidth iconName="MessageCircle" iconPosition="left">
                    Request Connection
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="max-w-4xl mx-auto bg-card border border-border rounded-lg p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-2">Join Our Community</h3>
            <p className="text-muted-foreground">
              Participate in case studies, share your success story, or connect with industry peers
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Full Name"
                type="text"
                placeholder="John Doe"
                value={formData?.name}
                onChange={(e) => handleInputChange('name', e?.target?.value)}
                required />


              <Input
                label="Email Address"
                type="email"
                placeholder="john.doe@company.com"
                value={formData?.email}
                onChange={(e) => handleInputChange('email', e?.target?.value)}
                required />

            </div>

            <Input
              label="Company Name"
              type="text"
              placeholder="Your Company Inc."
              value={formData?.company}
              onChange={(e) => handleInputChange('company', e?.target?.value)}
              required />


            <Select
              label="Industry"
              options={industryOptions}
              value={formData?.industry}
              onChange={(value) => handleInputChange('industry', value)}
              required />


            <Select
              label="Area of Interest"
              options={interestOptions}
              value={formData?.interest}
              onChange={(value) => handleInputChange('interest', value)}
              required />


            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                type="submit"
                variant="default"
                iconName="Send"
                iconPosition="left"
                className="flex-1">

                Submit Request
              </Button>
              <Button
                type="button"
                variant="outline"
                iconName="Calendar"
                iconPosition="left"
                className="flex-1">

                Schedule Call Instead
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>);

};

export default PeerConnectionSection;