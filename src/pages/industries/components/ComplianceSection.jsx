import React from 'react';
import Icon from '../../../components/AppIcon';

const ComplianceSection = () => {
  const complianceData = [
    {
      category: "Financial Services",
      icon: "Building2",
      standards: [
        { name: "SOC 2 Type II", description: "Security and availability controls", icon: "Shield" },
        { name: "PCI DSS", description: "Payment card data security", icon: "CreditCard" },
        { name: "GLBA", description: "Financial privacy protection", icon: "Lock" },
        { name: "FFIEC", description: "IT examination standards", icon: "FileCheck" }
      ]
    },
    {
      category: "Healthcare",
      icon: "Heart",
      standards: [
        { name: "HIPAA", description: "Patient data protection", icon: "ShieldCheck" },
        { name: "HITECH", description: "Health IT security", icon: "Database" },
        { name: "FDA 21 CFR Part 11", description: "Electronic records compliance", icon: "FileText" },
        { name: "HL7 FHIR", description: "Healthcare data exchange", icon: "Network" }
      ]
    },
    {
      category: "Manufacturing",
      icon: "Factory",
      standards: [
        { name: "ISO 27001", description: "Information security management", icon: "Award" },
        { name: "NIST CSF", description: "Cybersecurity framework", icon: "Shield" },
        { name: "IEC 62443", description: "Industrial automation security", icon: "Settings" },
        { name: "CMMC", description: "Defense supply chain security", icon: "Lock" }
      ]
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-success/10 text-success text-sm font-medium">
            <Icon name="ShieldCheck" size={16} />
            <span>Compliance & Security</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Industry-Specific Compliance Expertise
          </h2>
          <p className="text-lg text-muted-foreground">
            We maintain certifications and expertise across all major industry regulatory frameworks to ensure your technology solutions meet the highest compliance standards.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {complianceData?.map((category, index) => (
            <div key={index} className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Icon name={category?.icon} size={24} color="var(--color-primary)" />
                </div>
                <h3 className="text-xl font-bold text-foreground">{category?.category}</h3>
              </div>

              <div className="space-y-4">
                {category?.standards?.map((standard, idx) => (
                  <div key={idx} className="flex gap-3 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                    <div className="flex-shrink-0 mt-1">
                      <Icon name={standard?.icon} size={20} color="var(--color-success)" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{standard?.name}</h4>
                      <p className="text-sm text-muted-foreground">{standard?.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 bg-primary/5 rounded-xl border border-primary/20 text-center">
          <Icon name="Award" size={48} color="var(--color-primary)" className="mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-foreground mb-2">
            Certified Security & Compliance Partners
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our team maintains active certifications and undergoes continuous training to stay current with evolving regulatory requirements across all industries we serve.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="px-4 py-2 bg-card rounded-lg border border-border">
              <span className="text-sm font-medium text-foreground">ISO 27001 Certified</span>
            </div>
            <div className="px-4 py-2 bg-card rounded-lg border border-border">
              <span className="text-sm font-medium text-foreground">SOC 2 Type II</span>
            </div>
            <div className="px-4 py-2 bg-card rounded-lg border border-border">
              <span className="text-sm font-medium text-foreground">HIPAA Compliant</span>
            </div>
            <div className="px-4 py-2 bg-card rounded-lg border border-border">
              <span className="text-sm font-medium text-foreground">PCI DSS Level 1</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComplianceSection;