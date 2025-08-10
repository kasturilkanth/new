import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Building2, 
  MapPin, 
  DollarSign, 
  TrendingUp, 
  Users,
  Calendar,
  Eye
} from "lucide-react";

interface BuyerCardProps {
  buyer: {
    id: string;
    name: string;
    title: string;
    company: string;
    location: string;
    budget: string;
    experience: string;
    industries: string[];
    timeline: string;
    verified: boolean;
    avatar?: string;
  };
  onAccept: (id: string) => void;
  onReject: (id: string) => void;
  onViewProfile: (id: string) => void;
}

const BuyerCard = ({ buyer, onAccept, onReject, onViewProfile }: BuyerCardProps) => {
  return (
    <Card className="p-6 bg-card border border-border shadow-card hover:shadow-elevated transition-all duration-300 group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white font-semibold text-lg">
            {buyer.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
              {buyer.name}
            </h3>
            <p className="text-sm text-muted-foreground">{buyer.title}</p>
            {buyer.verified && (
              <Badge variant="secondary" className="mt-1">
                ✓ Verified
              </Badge>
            )}
          </div>
        </div>
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => onViewProfile(buyer.id)}
          className="opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Eye className="w-4 h-4" />
        </Button>
      </div>

      {/* Key Information */}
      <div className="space-y-3 mb-6">
        <div className="flex items-center space-x-2 text-sm">
          <Building2 className="w-4 h-4 text-muted-foreground" />
          <span className="text-foreground font-medium">{buyer.company}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm">
          <MapPin className="w-4 h-4 text-muted-foreground" />
          <span className="text-muted-foreground">{buyer.location}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm">
          <DollarSign className="w-4 h-4 text-success" />
          <span className="text-foreground font-medium">{buyer.budget}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm">
          <TrendingUp className="w-4 h-4 text-muted-foreground" />
          <span className="text-muted-foreground">{buyer.experience} experience</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <span className="text-muted-foreground">{buyer.timeline}</span>
        </div>
      </div>

      {/* Industries */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground mb-2">Interested Industries:</p>
        <div className="flex flex-wrap gap-2">
          {buyer.industries.map((industry, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {industry}
            </Badge>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex space-x-3">
        <Button
          variant="reject"
          className="flex-1"
          onClick={() => onReject(buyer.id)}
        >
          Pass
        </Button>
        <Button
          variant="match"
          className="flex-1"
          onClick={() => onAccept(buyer.id)}
        >
          Connect
        </Button>
      </div>
    </Card>
  );
};

export default BuyerCard;