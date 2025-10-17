'use client';

import { Property } from '@/types/property';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin } from 'lucide-react';

interface MapViewProps {
  properties: Property[];
  onPropertySelect?: (property: Property) => void;
}

export default function MapView({ properties, onPropertySelect }: MapViewProps) {
  return (
    <Card className="h-full min-h-[600px] relative overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
      {/* Simplified map representation */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center space-y-4">
          <MapPin className="w-16 h-16 mx-auto text-primary" />
          <div>
            <h3 className="text-xl font-semibold mb-2">Interactive Map View</h3>
            <p className="text-muted-foreground">
              Map integration ready for Google Maps or Mapbox
            </p>
          </div>
        </div>
      </div>

      {/* Property pins overlay */}
      <div className="absolute inset-0 p-8">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto mt-20">
          {properties.slice(0, 6).map((property, index) => (
            <Badge
              key={property.id}
              className="cursor-pointer hover:scale-110 transition-transform bg-white text-black hover:bg-white shadow-lg"
              onClick={() => onPropertySelect?.(property)}
              style={{
                position: 'relative',
                top: `${index * 20}px`,
                left: `${index * 30}px`,
              }}
            >
              ${property.price}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}
