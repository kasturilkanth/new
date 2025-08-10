import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Upload,
  Brain,
  MessageSquare,
  Calendar,
  DollarSign,
  Scale,
  Shield,
  TrendingUp
} from "lucide-react";

const DealWorkflow = () => {
  const [activeStep, setActiveStep] = useState(0);

  // Mock deal data
  const deal = {
    id: "DEAL-001",
    buyer: {
      name: "Sarah Chen",
      company: "Growth Capital Partners"
    },
    seller: {
      name: "TechFlow Solutions",
      owner: "John Smith"
    },
    status: "due_diligence",
    progress: 45,
    value: "$3.2M",
    timeline: "Expected close: March 2024"
  };

  const dealSteps = [
    {
      id: "initial_match",
      title: "Initial Match",
      status: "completed",
      description: "Buyer and seller connected",
      icon: CheckCircle,
      color: "text-success"
    },
    {
      id: "nda_execution",
      title: "NDA & LOI",
      status: "completed", 
      description: "Legal agreements signed",
      icon: Shield,
      color: "text-success"
    },
    {
      id: "due_diligence",
      title: "Due Diligence",
      status: "in_progress",
      description: "Financial and legal review",
      icon: Clock,
      color: "text-primary"
    },
    {
      id: "valuation",
      title: "Valuation",
      status: "pending",
      description: "Business valuation process",
      icon: DollarSign,
      color: "text-muted-foreground"
    },
    {
      id: "final_negotiations",
      title: "Final Negotiations", 
      status: "pending",
      description: "Terms and conditions",
      icon: Scale,
      color: "text-muted-foreground"
    },
    {
      id: "closing",
      title: "Closing",
      status: "pending", 
      description: "Deal completion",
      icon: TrendingUp,
      color: "text-muted-foreground"
    }
  ];

  const dueDiligenceItems = [
    {
      category: "Financial Documents",
      items: [
        { name: "3-Year Financial Statements", status: "completed", aiSummary: "Revenue growth 15% YoY, healthy margins" },
        { name: "Tax Returns", status: "completed", aiSummary: "No red flags identified" },
        { name: "Bank Statements", status: "in_progress", aiSummary: null },
        { name: "Accounts Receivable Aging", status: "pending", aiSummary: null }
      ]
    },
    {
      category: "Legal Documents", 
      items: [
        { name: "Articles of Incorporation", status: "completed", aiSummary: "Standard Delaware C-Corp structure" },
        { name: "Material Contracts", status: "in_progress", aiSummary: null },
        { name: "Intellectual Property", status: "pending", aiSummary: null },
        { name: "Litigation History", status: "completed", aiSummary: "No active litigation" }
      ]
    },
    {
      category: "Operational Documents",
      items: [
        { name: "Customer List & Contracts", status: "in_progress", aiSummary: null },
        { name: "Employee Records", status: "pending", aiSummary: null },
        { name: "Operational Procedures", status: "pending", aiSummary: null }
      ]
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4 text-success" />;
      case 'in_progress': return <Clock className="w-4 h-4 text-primary" />;
      case 'pending': return <AlertCircle className="w-4 h-4 text-muted-foreground" />;
      default: return <AlertCircle className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-success/10 text-success border-success/20';
      case 'in_progress': return 'bg-primary/10 text-primary border-primary/20';
      case 'pending': return 'bg-muted text-muted-foreground border-border';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Deal Header */}
        <Card className="p-6 bg-gradient-trust border-0">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <h1 className="text-2xl font-bold text-accent-foreground">{deal.id}</h1>
                <Badge className={getStatusColor(deal.status)}>
                  Due Diligence
                </Badge>
              </div>
              <p className="text-accent-foreground/80 mb-1">
                {deal.seller.name} → {deal.buyer.company}
              </p>
              <p className="text-lg font-semibold text-accent-foreground">{deal.value}</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-accent-foreground">{deal.progress}%</div>
              <div className="text-sm text-accent-foreground/80">Complete</div>
              <Progress value={deal.progress} className="w-32 mt-2" />
            </div>
          </div>
        </Card>

        {/* Deal Timeline */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6 text-foreground">Deal Progress</h2>
          <div className="space-y-4">
            {dealSteps.map((step, index) => {
              const Icon = step.icon;
              const isActive = step.status === 'in_progress';
              const isCompleted = step.status === 'completed';
              
              return (
                <div key={step.id} className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    isCompleted ? 'bg-success' : 
                    isActive ? 'bg-primary' : 'bg-muted'
                  }`}>
                    <Icon className={`w-5 h-5 ${
                      isCompleted || isActive ? 'text-white' : 'text-muted-foreground'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-medium ${isActive ? 'text-primary' : isCompleted ? 'text-success' : 'text-muted-foreground'}`}>
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                  {isActive && (
                    <Badge variant="outline" className="border-primary text-primary">
                      In Progress
                    </Badge>
                  )}
                  {index < dealSteps.length - 1 && (
                    <div className={`absolute left-5 w-0.5 h-8 mt-10 ${
                      index < dealSteps.findIndex(s => s.status === 'in_progress') ? 'bg-success' : 'bg-muted'
                    }`} style={{ marginLeft: '1.25rem' }} />
                  )}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Due Diligence Section */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-foreground">Due Diligence Checklist</h2>
                <Button variant="outline">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Documents
                </Button>
              </div>

              <div className="space-y-6">
                {dueDiligenceItems.map((category) => (
                  <div key={category.category}>
                    <h3 className="font-medium text-foreground mb-3">{category.category}</h3>
                    <div className="space-y-2">
                      {category.items.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border">
                          <div className="flex items-center space-x-3">
                            {getStatusIcon(item.status)}
                            <span className="text-sm font-medium text-foreground">{item.name}</span>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            {item.aiSummary && (
                              <div className="flex items-center space-x-1 text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                                <Brain className="w-3 h-3" />
                                <span>{item.aiSummary}</span>
                              </div>
                            )}
                            <Badge className={getStatusColor(item.status)}>
                              {item.status.replace('_', ' ')}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            {/* AI Insights */}
            <Card className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Brain className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-foreground">AI Insights</h3>
              </div>
              
              <div className="space-y-4">
                <div className="p-3 bg-success/10 rounded-lg border border-success/20">
                  <div className="text-sm font-medium text-success mb-1">Strong Financial Health</div>
                  <div className="text-xs text-success/80">
                    Consistent revenue growth and healthy cash flow patterns detected.
                  </div>
                </div>
                
                <div className="p-3 bg-warning/10 rounded-lg border border-warning/20">
                  <div className="text-sm font-medium text-warning mb-1">Customer Concentration Risk</div>
                  <div className="text-xs text-warning/80">
                    Top 3 customers represent 65% of revenue. Consider diversification strategies.
                  </div>
                </div>
                
                <Button variant="outline" className="w-full">
                  <Brain className="w-4 h-4 mr-2" />
                  Generate Full AI Report
                </Button>
              </div>
            </Card>

            {/* Communication */}
            <Card className="p-6">
              <h3 className="font-semibold text-foreground mb-4">Deal Communication</h3>
              
              <div className="space-y-3">
                <Button variant="default" className="w-full justify-start">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Message Buyer
                </Button>
                
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Call
                </Button>
                
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="w-4 h-4 mr-2" />
                  Share Documents
                </Button>
              </div>
            </Card>

            {/* Deal Notes */}
            <Card className="p-6">
              <h3 className="font-semibold text-foreground mb-4">Deal Notes</h3>
              <Textarea
                placeholder="Add notes about this deal..."
                className="mb-3"
                rows={4}
              />
              <Button variant="outline" size="sm">
                Save Notes
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DealWorkflow;