'use client';

import { Property } from '@/types/property';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  Award, 
  MapPin,
  Users,
  Star,
  BarChart3,
  Info
} from 'lucide-react';

interface DeepDiveProps {
  property?: Property;
  properties?: Property[];
}

export default function DeepDive({ property, properties = [] }: DeepDiveProps) {
  // Calculate market insights
  const avgPrice = properties.length > 0 
    ? Math.round(properties.reduce((sum, p) => sum + p.price, 0) / properties.length)
    : 0;
  
  const avgRating = properties.length > 0
    ? (properties.reduce((sum, p) => sum + p.rating, 0) / properties.length).toFixed(2)
    : '0';

  const priceComparison = property 
    ? ((property.price / avgPrice - 1) * 100).toFixed(0)
    : '0';

  const popularAmenities = properties.length > 0
    ? Object.entries(
        properties.flatMap(p => p.amenities).reduce((acc, amenity) => {
          acc[amenity] = (acc[amenity] || 0) + 1;
          return acc;
        }, {} as Record<string, number>)
      )
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
    : [];

  return (
    <div className="space-y-6 bg-white p-6 rounded-lg">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <BarChart3 className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Deep Dive Analytics</h2>
          <p className="text-sm text-muted-foreground">
            Comprehensive insights and market analysis
          </p>
        </div>
      </div>

      <Separator />

      {/* Market Overview */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Market Overview
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">Avg Price</span>
            </div>
            <p className="text-2xl font-bold text-blue-900">${avgPrice}</p>
            <p className="text-xs text-blue-700 mt-1">per night</p>
          </Card>

          <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-green-900">Avg Rating</span>
            </div>
            <p className="text-2xl font-bold text-green-900">{avgRating}</p>
            <p className="text-xs text-green-700 mt-1">out of 5.0</p>
          </Card>

          <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-5 h-5 text-purple-600" />
              <span className="text-sm font-medium text-purple-900">Properties</span>
            </div>
            <p className="text-2xl font-bold text-purple-900">{properties.length}</p>
            <p className="text-xs text-purple-700 mt-1">available</p>
          </Card>
        </div>
      </div>

      <Separator />

      {/* Property Specific Analysis */}
      {property && (
        <>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Info className="w-5 h-5" />
              Property Analysis
            </h3>

            <Card className="p-4 border-2">
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Price Competitiveness</span>
                    <Badge variant={Number(priceComparison) > 0 ? "destructive" : "default"}>
                      {Number(priceComparison) > 0 ? '+' : ''}{priceComparison}%
                    </Badge>
                  </div>
                  <Progress 
                    value={Math.min(100, Math.max(0, 50 + Number(priceComparison)))} 
                    className="h-2"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    {Number(priceComparison) > 0 
                      ? 'Above market average' 
                      : 'Below market average'}
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Guest Rating</span>
                    <Badge variant="secondary">
                      {property.rating} / 5.0
                    </Badge>
                  </div>
                  <Progress value={property.rating * 20} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">
                    Based on {property.reviewCount} reviews
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Capacity Utilization</span>
                    <Badge variant="secondary">
                      {property.maxGuests} guests
                    </Badge>
                  </div>
                  <Progress value={(property.maxGuests / 12) * 100} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">
                    {property.bedrooms} bedrooms · {property.beds} beds
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <Separator />
        </>
      )}

      {/* Popular Amenities */}
      {popularAmenities.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Award className="w-5 h-5" />
            Most Popular Amenities
          </h3>

          <div className="space-y-3">
            {popularAmenities.map(([amenity, count]) => (
              <div key={amenity} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{amenity}</span>
                  <span className="text-xs text-muted-foreground">
                    {count} properties
                  </span>
                </div>
                <Progress 
                  value={(count / properties.length) * 100} 
                  className="h-2"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <Separator />

      {/* Booking Insights */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Booking Insights
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4">
            <Users className="w-5 h-5 text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">Avg Capacity</p>
            <p className="text-xl font-bold">
              {properties.length > 0 
                ? Math.round(properties.reduce((sum, p) => sum + p.maxGuests, 0) / properties.length)
                : 0} guests
            </p>
          </Card>

          <Card className="p-4">
            <Award className="w-5 h-5 text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">Superhosts</p>
            <p className="text-xl font-bold">
              {properties.filter(p => p.host.superhost).length}
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
