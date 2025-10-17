import { Property } from '@/types/property';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Users, Bed, Bath } from 'lucide-react';
import Image from 'next/image';

interface PropertyCardProps {
  property: Property;
  onSelect?: (property: Property) => void;
}

export default function PropertyCard({ property, onSelect }: PropertyCardProps) {
  return (
    <Card 
      className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group bg-white"
      onClick={() => onSelect?.(property)}
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {property.host.superhost && (
          <Badge className="absolute top-3 left-3 bg-white text-black hover:bg-white">
            Superhost
          </Badge>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="font-semibold text-lg line-clamp-1 mb-1">
              {property.title}
            </h3>
            <p className="text-sm text-muted-foreground">
              {property.location.city}, {property.location.country}
            </p>
          </div>
          <div className="flex items-center gap-1 ml-2">
            <Star className="w-4 h-4 fill-black" />
            <span className="font-semibold text-sm">{property.rating}</span>
            <span className="text-xs text-muted-foreground">({property.reviewCount})</span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{property.maxGuests} guests</span>
          </div>
          <div className="flex items-center gap-1">
            <Bed className="w-4 h-4" />
            <span>{property.bedrooms} bed</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="w-4 h-4" />
            <span>{property.bathrooms} bath</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {property.amenities.slice(0, 3).map((amenity) => (
            <Badge key={amenity} variant="secondary" className="text-xs">
              {amenity}
            </Badge>
          ))}
          {property.amenities.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{property.amenities.length - 3} more
            </Badge>
          )}
        </div>

        <div className="flex items-baseline gap-1 pt-3 border-t">
          <span className="text-xl font-bold">${property.price}</span>
          <span className="text-sm text-muted-foreground">/ night</span>
        </div>
      </div>
    </Card>
  );
}
