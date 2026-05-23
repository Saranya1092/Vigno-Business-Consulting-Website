import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [interests, setInterests] = useState({
    digitalTransformation: false,
    cloudSolutions: false,
    cybersecurity: false,
    dataAnalytics: false
  });
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e?.preventDefault();
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setInterests({
        digitalTransformation: false,
        cloudSolutions: false,
        cybersecurity: false,
        dataAnalytics: false
      });
      setSubscribed(false);
    }, 3000);
  };

  return (
    <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-xl p-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-3 bg-primary/10 rounded-lg">
          <Icon name="Mail" size={28} color="var(--color-primary)" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-foreground">Stay Informed</h3>
          <p className="text-muted-foreground">Get the latest insights delivered to your inbox</p>
        </div>
      </div>
      {subscribed ? (
        <div className="bg-success/10 border border-success/20 rounded-lg p-6 text-center">
          <Icon name="CheckCircle" size={48} color="var(--color-success)" className="mx-auto mb-3" />
          <h4 className="text-lg font-semibold text-success mb-2">Successfully Subscribed!</h4>
          <p className="text-sm text-muted-foreground">Check your email for confirmation</p>
        </div>
      ) : (
        <form onSubmit={handleSubscribe} className="space-y-4">
          <Input
            type="email"
            label="Email Address"
            placeholder="your.email@company.com"
            value={email}
            onChange={(e) => setEmail(e?.target?.value)}
            required
          />

          <div>
            <p className="text-sm font-medium text-foreground mb-3">Select your interests:</p>
            <div className="space-y-2">
              <Checkbox
                label="Digital Transformation"
                checked={interests?.digitalTransformation}
                onChange={(e) => setInterests({...interests, digitalTransformation: e?.target?.checked})}
              />
              <Checkbox
                label="Cloud Solutions"
                checked={interests?.cloudSolutions}
                onChange={(e) => setInterests({...interests, cloudSolutions: e?.target?.checked})}
              />
              <Checkbox
                label="Cybersecurity"
                checked={interests?.cybersecurity}
                onChange={(e) => setInterests({...interests, cybersecurity: e?.target?.checked})}
              />
              <Checkbox
                label="Data Analytics & AI"
                checked={interests?.dataAnalytics}
                onChange={(e) => setInterests({...interests, dataAnalytics: e?.target?.checked})}
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="default"
            fullWidth
            iconName="Send"
            iconPosition="right"
          >
            Subscribe Now
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            By subscribing, you agree to our Privacy Policy and consent to receive updates from Vigno.
          </p>
        </form>
      )}
    </div>
  );
};

export default NewsletterSignup;