import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ConsultationCTA = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    industry: '',
    phone: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const industryOptions = [
    { value: 'banking', label: 'Banking & Financial Services' },
    { value: 'healthcare', label: 'Healthcare & Life Sciences' },
    { value: 'manufacturing', label: 'Manufacturing & Industrial' },
    { value: 'retail', label: 'Retail & E-commerce' },
    { value: 'education', label: 'Education & Training' },
    { value: 'logistics', label: 'Logistics & Supply Chain' },
    { value: 'energy', label: 'Energy & Utilities' },
    { value: 'other', label: 'Other' }
  ];

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.name?.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Invalid email format';
    }
    
    if (!formData?.company?.trim()) {
      newErrors.company = 'Company name is required';
    }
    
    if (!formData?.industry) {
      newErrors.industry = 'Please select an industry';
    }
    
    if (!formData?.phone?.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      setTimeout(() => {
        alert('Thank you for your interest! Our team will contact you within 24 hours.');
        setFormData({
          name: '',
          email: '',
          company: '',
          industry: '',
          phone: '',
          message: ''
        });
        setIsSubmitting(false);
      }, 1500);
    }
  };

  const benefits = [
    {
      icon: "Calendar",
      title: "Flexible Scheduling",
      description: "Choose a time that works best for you"
    },
    {
      icon: "Users",
      title: "Expert Consultation",
      description: "Meet with industry-specialized consultants"
    },
    {
      icon: "FileText",
      title: "Custom Proposal",
      description: "Receive tailored solutions for your needs"
    },
    {
      icon: "Shield",
      title: "No Obligation",
      description: "Free consultation with no commitment"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Schedule a free consultation with our experts to discuss your technology needs
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              <div className="bg-card p-8 rounded-2xl border border-border">
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  What to Expect
                </h3>
                <div className="space-y-6">
                  {benefits?.map((benefit, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                        <Icon name={benefit?.icon} size={24} color="var(--color-primary)" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">
                          {benefit?.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {benefit?.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-success/10 p-6 rounded-xl border border-success/20">
                <div className="flex items-start gap-3">
                  <Icon name="Clock" size={24} color="var(--color-success)" className="flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground mb-2">
                      Quick Response Time
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Our team typically responds within 2 business hours. For urgent inquiries, call us directly at (555) 123-4567.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-6 bg-card rounded-xl border border-border">
                  <p className="text-3xl font-bold text-primary mb-2">24/7</p>
                  <p className="text-sm text-muted-foreground">Support Available</p>
                </div>
                <div className="text-center p-6 bg-card rounded-xl border border-border">
                  <p className="text-3xl font-bold text-primary mb-2">&lt;2hrs</p>
                  <p className="text-sm text-muted-foreground">Response Time</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border shadow-xl">
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Request Your Consultation
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  label="Full Name"
                  type="text"
                  placeholder="John Doe"
                  value={formData?.name}
                  onChange={(e) => handleChange('name', e?.target?.value)}
                  error={errors?.name}
                  required
                />

                <Input
                  label="Work Email"
                  type="email"
                  placeholder="john.doe@company.com"
                  value={formData?.email}
                  onChange={(e) => handleChange('email', e?.target?.value)}
                  error={errors?.email}
                  required
                />

                <Input
                  label="Company Name"
                  type="text"
                  placeholder="Your Company"
                  value={formData?.company}
                  onChange={(e) => handleChange('company', e?.target?.value)}
                  error={errors?.company}
                  required
                />

                <Select
                  label="Industry"
                  placeholder="Select your industry"
                  options={industryOptions}
                  value={formData?.industry}
                  onChange={(value) => handleChange('industry', value)}
                  error={errors?.industry}
                  required
                />

                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={formData?.phone}
                  onChange={(e) => handleChange('phone', e?.target?.value)}
                  error={errors?.phone}
                  required
                />

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message (Optional)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your technology needs..."
                    value={formData?.message}
                    onChange={(e) => handleChange('message', e?.target?.value)}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  variant="default"
                  size="lg"
                  fullWidth
                  loading={isSubmitting}
                  iconName="Send"
                  iconPosition="right"
                >
                  Schedule Consultation
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  By submitting this form, you agree to our Privacy Policy and Terms of Service
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultationCTA;