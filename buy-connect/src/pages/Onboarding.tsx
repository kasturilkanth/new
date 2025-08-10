import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { 
  Building2, 
  DollarSign, 
  Clock, 
  Target,
  ArrowRight,
  ArrowLeft,
  CheckCircle
} from "lucide-react";

const Onboarding = () => {
  const [userType, setUserType] = useState<'buyer' | 'seller' | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<any>({});

  const sellerSteps = [
    {
      title: "Business Overview",
      icon: Building2,
      fields: [
        { name: "businessName", label: "Business Name", type: "text", required: true },
        { name: "industry", label: "Primary Industry", type: "select", options: ["Technology", "Healthcare", "Retail", "Manufacturing", "Services", "Other"], required: true },
        { name: "businessAge", label: "Years in Business", type: "number", required: true },
        { name: "description", label: "Business Description", type: "textarea", placeholder: "Describe what your business does, its unique value proposition...", required: true }
      ]
    },
    {
      title: "Financial Information",
      icon: DollarSign,
      fields: [
        { name: "revenue", label: "Annual Revenue", type: "select", options: ["Under $1M", "$1M-$5M", "$5M-$10M", "$10M-$25M", "$25M+"], required: true },
        { name: "profitMargin", label: "Profit Margin", type: "select", options: ["0-10%", "10-20%", "20-30%", "30%+"], required: true },
        { name: "askingPrice", label: "Asking Price Range", type: "text", placeholder: "e.g., $2M-$3M", required: true },
        { name: "financing", label: "Seller Financing Available?", type: "radio", options: ["Yes", "No", "Maybe"], required: true }
      ]
    },
    {
      title: "Sale Details",
      icon: Target,
      fields: [
        { name: "timeline", label: "Preferred Sale Timeline", type: "select", options: ["Within 3 months", "3-6 months", "6-12 months", "12+ months"], required: true },
        { name: "involvement", label: "Post-Sale Involvement", type: "radio", options: ["Complete exit", "Stay for transition", "Ongoing advisory role"], required: true },
        { name: "dealBreakers", label: "Deal Breakers", type: "textarea", placeholder: "Any specific requirements or deal-breakers for potential buyers...", required: false }
      ]
    }
  ];

  const buyerSteps = [
    {
      title: "Investment Profile",
      icon: DollarSign,
      fields: [
        { name: "name", label: "Full Name", type: "text", required: true },
        { name: "title", label: "Professional Title", type: "text", required: true },
        { name: "company", label: "Company/Fund", type: "text", required: true },
        { name: "experience", label: "Years of M&A Experience", type: "select", options: ["0-2 years", "3-5 years", "6-10 years", "10+ years"], required: true }
      ]
    },
    {
      title: "Investment Criteria",
      icon: Target,
      fields: [
        { name: "budget", label: "Investment Budget", type: "select", options: ["Under $1M", "$1M-$5M", "$5M-$10M", "$10M-$25M", "$25M+"], required: true },
        { name: "industries", label: "Preferred Industries", type: "multiselect", options: ["Technology", "Healthcare", "Retail", "Manufacturing", "Services"], required: true },
        { name: "businessModel", label: "Preferred Business Model", type: "checkbox", options: ["B2B", "B2C", "Marketplace", "SaaS", "E-commerce"], required: true },
        { name: "geography", label: "Geographic Preferences", type: "text", placeholder: "e.g., West Coast, Remote-friendly, etc.", required: false }
      ]
    },
    {
      title: "Acquisition Details",
      icon: Clock,
      fields: [
        { name: "timeline", label: "Acquisition Timeline", type: "select", options: ["Within 3 months", "3-6 months", "6-12 months", "12+ months"], required: true },
        { name: "involvement", label: "Post-Acquisition Involvement", type: "radio", options: ["Hands-off investor", "Active management", "Strategic advisor"], required: true },
        { name: "financing", label: "Financing Structure", type: "checkbox", options: ["Cash", "Stock", "Seller financing", "Bank financing"], required: true },
        { name: "goals", label: "Investment Goals", type: "textarea", placeholder: "What are you hoping to achieve with this acquisition?", required: false }
      ]
    }
  ];

  const steps = userType === 'seller' ? sellerSteps : buyerSteps;
  const totalSteps = steps.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete onboarding
      console.log('Onboarding complete:', formData);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateFormData = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  if (!userType) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8 text-center">
          <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <Building2 className="w-8 h-8 text-white" />
          </div>
          
          <h1 className="text-2xl font-bold mb-2 text-foreground">Welcome to BuyConnect</h1>
          <p className="text-muted-foreground mb-8">
            Let's set up your profile to connect you with the right opportunities
          </p>

          <div className="space-y-4">
            <Button
              variant="hero"
              size="lg"
              className="w-full"
              onClick={() => setUserType('seller')}
            >
              I'm Selling a Business
              <Building2 className="w-5 h-5 ml-2" />
            </Button>
            
            <Button
              variant="trust"
              size="lg"
              className="w-full"
              onClick={() => setUserType('buyer')}
            >
              I'm Looking to Buy
              <Target className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const currentStepData = steps[currentStep];
  const StepIcon = currentStepData.icon;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border px-6 py-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-hero rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">BuyConnect</span>
            </div>
            <div className="text-sm text-muted-foreground">
              Step {currentStep + 1} of {totalSteps}
            </div>
          </div>
          
          <div className="mt-4">
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto p-6">
        <Card className="p-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
              <StepIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">{currentStepData.title}</h2>
              <p className="text-muted-foreground">
                {userType === 'seller' ? 'Tell us about your business' : 'Share your investment criteria'}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {currentStepData.fields.map((field) => (
              <div key={field.name} className="space-y-2">
                <Label htmlFor={field.name} className="text-sm font-medium text-foreground">
                  {field.label}
                  {field.required && <span className="text-destructive ml-1">*</span>}
                </Label>
                
                {field.type === 'text' && (
                  <Input
                    id={field.name}
                    placeholder={field.placeholder}
                    value={formData[field.name] || ''}
                    onChange={(e) => updateFormData(field.name, e.target.value)}
                  />
                )}
                
                {field.type === 'number' && (
                  <Input
                    id={field.name}
                    type="number"
                    value={formData[field.name] || ''}
                    onChange={(e) => updateFormData(field.name, e.target.value)}
                  />
                )}
                
                {field.type === 'textarea' && (
                  <Textarea
                    id={field.name}
                    placeholder={field.placeholder}
                    value={formData[field.name] || ''}
                    onChange={(e) => updateFormData(field.name, e.target.value)}
                    rows={3}
                  />
                )}
                
                {field.type === 'select' && (
                  <select
                    className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground"
                    value={formData[field.name] || ''}
                    onChange={(e) => updateFormData(field.name, e.target.value)}
                  >
                    <option value="">Select...</option>
                    {field.options?.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                )}
                
                {field.type === 'radio' && (
                  <RadioGroup
                    value={formData[field.name] || ''}
                    onValueChange={(value) => updateFormData(field.name, value)}
                  >
                    {field.options?.map((option) => (
                      <div key={option} className="flex items-center space-x-2">
                        <RadioGroupItem value={option} id={`${field.name}-${option}`} />
                        <Label htmlFor={`${field.name}-${option}`}>{option}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                )}

                {field.type === 'checkbox' && (
                  <div className="space-y-2">
                    {field.options?.map((option) => (
                      <div key={option} className="flex items-center space-x-2">
                        <Checkbox
                          id={`${field.name}-${option}`}
                          checked={(formData[field.name] || []).includes(option)}
                          onCheckedChange={(checked) => {
                            const current = formData[field.name] || [];
                            const updated = checked
                              ? [...current, option]
                              : current.filter((item: string) => item !== option);
                            updateFormData(field.name, updated);
                          }}
                        />
                        <Label htmlFor={`${field.name}-${option}`}>{option}</Label>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 0}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            
            <Button
              variant={currentStep === totalSteps - 1 ? "hero" : "default"}
              onClick={handleNext}
            >
              {currentStep === totalSteps - 1 ? (
                <>
                  Complete Setup
                  <CheckCircle className="w-4 h-4 ml-2" />
                </>
              ) : (
                <>
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Onboarding;