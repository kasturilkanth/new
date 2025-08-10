import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import BuyerCard from "@/components/BuyerCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Filter, 
  SortDesc,
  Heart,
  X,
  MessageSquare,
  TrendingUp
} from "lucide-react";

const Matches = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);

  // Mock data - in reality this would come from API
  const potentialBuyers = [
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
    },
    {
      id: '3',
      name: 'Amanda Foster',
      title: 'Managing Partner',
      company: 'Innovation Ventures',
      location: 'New York, NY',
      budget: '$5-10M',
      experience: '15+ years',
      industries: ['Technology', 'AI/ML', 'SaaS'],
      timeline: 'Within 12 months',
      verified: true
    },
    {
      id: '4',
      name: 'David Kim',
      title: 'Senior Associate',
      company: 'Pacific Growth Fund',
      location: 'Seattle, WA',
      budget: '$3-7M',
      experience: '6 years',
      industries: ['E-commerce', 'Consumer Goods'],
      timeline: 'Within 6 months',
      verified: false
    }
  ];

  const [matches, setMatches] = useState<string[]>([]);
  const [rejected, setRejected] = useState<string[]>([]);

  const handleAccept = (buyerId: string) => {
    setMatches([...matches, buyerId]);
    console.log('Match created with buyer:', buyerId);
    // In real app, this would trigger API call to create match
  };

  const handleReject = (buyerId: string) => {
    setRejected([...rejected, buyerId]);
    console.log('Rejected buyer:', buyerId);
  };

  const handleViewProfile = (buyerId: string) => {
    console.log('Viewing full profile for:', buyerId);
    // Navigate to detailed profile view
  };

  const availableBuyers = potentialBuyers.filter(
    buyer => !matches.includes(buyer.id) && !rejected.includes(buyer.id)
  );

  const matchedBuyers = potentialBuyers.filter(buyer => matches.includes(buyer.id));

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Find Your Buyers</h1>
            <p className="text-muted-foreground">
              Discover qualified buyers actively looking for businesses like yours
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="outline" onClick={() => setFilterOpen(!filterOpen)}>
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <Button variant="outline">
              <SortDesc className="w-4 h-4 mr-2" />
              Sort
            </Button>
          </div>
        </div>

        {/* Search */}
        <Card className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by location, industry, budget..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </Card>

        {/* Matched Buyers */}
        {matchedBuyers.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-4 text-foreground flex items-center">
              <Heart className="w-5 h-5 mr-2 text-success" />
              Your Matches ({matchedBuyers.length})
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {matchedBuyers.map((buyer) => (
                <Card key={buyer.id} className="p-4 bg-gradient-trust border-0">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-semibold">
                        {buyer.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h3 className="font-semibold text-accent-foreground">{buyer.name}</h3>
                        <p className="text-sm text-accent-foreground/80">{buyer.company}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <MessageSquare className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="text-sm text-accent-foreground/80">
                    Budget: {buyer.budget}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground">{availableBuyers.length}</div>
            <div className="text-sm text-muted-foreground">Available Buyers</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-success">{matches.length}</div>
            <div className="text-sm text-muted-foreground">Matches</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-muted-foreground">{rejected.length}</div>
            <div className="text-sm text-muted-foreground">Passed</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">85%</div>
            <div className="text-sm text-muted-foreground">Match Rate</div>
          </Card>
        </div>

        {/* Available Buyers */}
        <div>
          <h2 className="text-xl font-semibold mb-6 text-foreground">
            Potential Buyers ({availableBuyers.length})
          </h2>
          
          {availableBuyers.length === 0 ? (
            <Card className="p-12 text-center">
              <TrendingUp className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2 text-foreground">All caught up!</h3>
              <p className="text-muted-foreground mb-6">
                You've reviewed all available buyers. Check back soon for new profiles.
              </p>
              <Button variant="outline">Adjust Your Preferences</Button>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {availableBuyers.map((buyer) => (
                <BuyerCard
                  key={buyer.id}
                  buyer={buyer}
                  onAccept={handleAccept}
                  onReject={handleReject}
                  onViewProfile={handleViewProfile}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Matches;