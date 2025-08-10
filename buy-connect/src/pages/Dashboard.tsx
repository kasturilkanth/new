import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import BuyerCard from "@/components/BuyerCard";
import { 
  TrendingUp, 
  Users, 
  FileText, 
  MessageSquare,
  Sparkles,
  ArrowRight
} from "lucide-react";

const Dashboard = () => {
  const [userType] = useState<'buyer' | 'seller'>('seller'); // This would come from auth context

  // Mock data
  const stats = {
    totalMatches: 12,
    activeDeals: 3,
    completedDeals: 8,
    messages: 24
  };

  const featuredBuyers = [
    {
      id: '1',
      name: 'Sarah Chen',
      title: 'Investment Director',
      company: 'Growth Capital Partners',
      location: 'San Francisco, CA',
      budget: '$2-5M',
      experience: '10+ years',
      industries: ['SaaS', 'E-commerce', 'FinTech'],
      timeline: 'Within 6 months',
      verified: true
    },
    {
      id: '2',
      name: 'Michael Rodriguez',
      title: 'Principal',
      company: 'Strategic Acquisitions LLC',
      location: 'Austin, TX',
      budget: '$1-3M',
      experience: '8 years',
      industries: ['Healthcare', 'B2B Services'],
      timeline: 'Within 3 months',
      verified: true
    }
  ];

  const handleAccept = (buyerId: string) => {
    console.log('Accepting buyer:', buyerId);
    // Handle match logic
  };

  const handleReject = (buyerId: string) => {
    console.log('Rejecting buyer:', buyerId);
    // Handle rejection logic
  };

  const handleViewProfile = (buyerId: string) => {
    console.log('Viewing profile:', buyerId);
    // Navigate to detailed profile
  };

  if (userType === 'seller') {
    return (
      <DashboardLayout>
        <div className="space-y-8">
          {/* Hero Section */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-hero p-8 text-white">
            <div className="relative z-10">
              <div className="flex items-center space-x-2 mb-4">
                <Sparkles className="w-6 h-6" />
                <span className="text-lg font-medium">Welcome back!</span>
              </div>
              <h1 className="text-3xl font-bold mb-2">Find Your Perfect Buyer</h1>
              <p className="text-lg opacity-90 mb-6">
                Discover qualified buyers actively seeking businesses like yours
              </p>
              <Button variant="outline" className="bg-white text-primary hover:bg-white/90">
                Update Your Business Profile
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <div className="absolute -right-4 -top-4 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="p-4 text-center bg-gradient-trust border-0">
              <Users className="w-8 h-8 mx-auto mb-2 text-accent-foreground" />
              <div className="text-2xl font-bold text-accent-foreground">{stats.totalMatches}</div>
              <div className="text-sm text-accent-foreground/80">Total Matches</div>
            </Card>
            
            <Card className="p-4 text-center">
              <FileText className="w-8 h-8 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold text-foreground">{stats.activeDeals}</div>
              <div className="text-sm text-muted-foreground">Active Deals</div>
            </Card>
            
            <Card className="p-4 text-center">
              <TrendingUp className="w-8 h-8 mx-auto mb-2 text-success" />
              <div className="text-2xl font-bold text-foreground">{stats.completedDeals}</div>
              <div className="text-sm text-muted-foreground">Completed</div>
            </Card>
            
            <Card className="p-4 text-center">
              <MessageSquare className="w-8 h-8 mx-auto mb-2 text-warm-accent" />
              <div className="text-2xl font-bold text-foreground">{stats.messages}</div>
              <div className="text-sm text-muted-foreground">New Messages</div>
            </Card>
          </div>

          {/* Featured Buyers */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Featured Buyers</h2>
              <Button variant="outline">
                View All Buyers
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {featuredBuyers.map((buyer) => (
                <BuyerCard
                  key={buyer.id}
                  buyer={buyer}
                  onAccept={handleAccept}
                  onReject={handleReject}
                  onViewProfile={handleViewProfile}
                />
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-foreground">Quick Actions</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <Button variant="trust" className="h-auto p-4 flex-col space-y-2">
                <Users className="w-6 h-6" />
                <span>Browse More Buyers</span>
              </Button>
              <Button variant="warm" className="h-auto p-4 flex-col space-y-2">
                <FileText className="w-6 h-6" />
                <span>Update Business Info</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex-col space-y-2">
                <MessageSquare className="w-6 h-6" />
                <span>Check Messages</span>
              </Button>
            </div>
          </Card>
        </div>
      </DashboardLayout>
    );
  }

  // Buyer dashboard would be different - focusing on seller for now
  return <DashboardLayout><div>Buyer Dashboard</div></DashboardLayout>;
};

export default Dashboard;