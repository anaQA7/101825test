'use client';

import { Property } from '@/types/property';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Users, Bed, Bath, MapPin, Award } from 'lucide-react';
import Image from 'next/image';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

interface PropertyDetailsProps {
  property: Property | null;
  open: boolean;
  onClose: () => void;
}

export default function PropertyDetails({ property, open, onClose }: PropertyDetailsProps) {
  if (!property) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl">{property.title}</DialogTitle>
        </DialogHeader>

        {/* Image Carousel */}
        <Carousel className="w-full">
          <CarouselContent>
            {property.images.map((image, index) => (
              <CarouselItem key={index}>
                <div className="relative h-96 w-full">
                  <Image
                    src={image}
                    alt={`${property.title} - Image ${index + 1}`}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>

        {/* Location and Rating */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{property.location.city}, {property.location.country}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-5 h-5 fill-black" />
            <span className="font-semibold">{property.rating}</span>
            <span className="text-muted-foreground">({property.reviewCount} reviews)</span>
          </div>
        </div>

        <Separator />

        {/* Host Info */}
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={property.host.avatar} />
            <AvatarFallback>{property.host.name[0]}</AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-lg">Hosted by {property.host.name}</h3>
              {property.host.superhost && (
                <Badge variant="secondary" className="gap-1">
                  <Award className="w-3 h-3" />
                  Superhost
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">Experienced host</p>
          </div>
        </div>

        <Separator />

        {/* Property Details */}
        <div className="grid grid-cols-4 gap-4">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="font-semibold">{property.maxGuests}</p>
              <p className="text-xs text-muted-foreground">Guests</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Bed className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="font-semibold">{property.bedrooms}</p>
              <p className="text-xs text-muted-foreground">Bedrooms</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Bed className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="font-semibold">{property.beds}</p>
              <p className="text-xs text-muted-foreground">Beds</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Bath className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="font-semibold">{property.bathrooms}</p>
              <p className="text-xs text-muted-foreground">Bathrooms</p>
            </div>
          </div>
        </div>

        <Separator />

        {/* Description */}
        <div>
          <h3 className="font-semibold text-lg mb-2">About this place</h3>
          <p className="text-muted-foreground">{property.description}</p>
        </div>

        <Separator />

        {/* Amenities */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Amenities</h3>
          <div className="grid grid-cols-2 gap-3">
            {property.amenities.map((amenity) => (
              <Badge key={amenity} variant="secondary" className="justify-start">
                {amenity}
              </Badge>
            ))}
          </div>
        </div>

        <Separator />

        {/* Booking Section */}
        <div className="flex items-center justify-between p-6 bg-secondary rounded-lg">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">${property.price}</span>
              <span className="text-muted-foreground">/ night</span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              {property.rating} ★ · {property.reviewCount} reviews
            </p>
          </div>
          <Button size="lg" className="px-8">
            Reserve
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
