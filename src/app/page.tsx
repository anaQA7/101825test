"use client";

import { useState, useMemo } from "react";
import { Property, FilterState } from "@/types/property";
import { mockProperties } from "@/data/mockProperties";
import SearchBar from "@/components/SearchBar";
import FilterPanel from "@/components/FilterPanel";
import PropertyCard from "@/components/PropertyCard";
import MapView from "@/components/MapView";
import PropertyDetails from "@/components/PropertyDetails";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LayoutGrid, Map } from "lucide-react";

export default function Page() {
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 1000],
    propertyTypes: [],
    amenities: [],
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null,
  );
  const [view, setView] = useState<"grid" | "map">("grid");

  const filteredProperties = useMemo(() => {
    return mockProperties.filter((property) => {
      // Price filter
      if (
        property.price < filters.priceRange[0] ||
        property.price > filters.priceRange[1]
      ) {
        return false;

        // Property type filter
        if (
          filters.propertyTypes.length > 0 &&
          !filters.propertyTypes.includes(property.type)
        ) {
          return false;
        }

        // Amenities filter
        if (filters.amenities.length > 0) {
          const hasAllAmenities = filters.amenities.every((amenity) =>
            property.amenities.includes(amenity)
          );
          if (!hasAllAmenities) return false;
        }
      }

      // Search query filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          property.title.toLowerCase().includes(query) ||
          property.location.city.toLowerCase().includes(query) ||
          property.location.country.toLowerCase().includes(query)
        );
      }

      return true;
    });
  }, [filters, searchQuery]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-4 w-[1406px]">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-primary">StayScape</h1>
            <div className="flex items-center gap-3">
              <FilterPanel filters={filters} onFiltersChange={setFilters} />
              <div className="hidden md:flex items-center gap-2 border rounded-lg p-1">
                <Button
                  variant={view === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setView("grid")}
                  className="gap-2"
                >
                  <LayoutGrid className="w-4 h-4" />
                  Grid
                </Button>
                <Button
                  variant={view === "map" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setView("map")}
                  className="gap-2"
                >
                  <Map className="w-4 h-4" />
                  Map
                </Button>
              </div>
            </div>
          </div>
          <SearchBar onSearch={setSearchQuery} />
        </div>
      </header>
      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">
            {filteredProperties.length} stays available
          </h2>
          <p className="text-muted-foreground">
            Discover unique places to stay around the world
          </p>
        </div>

        {/* Desktop View Toggle */}
        <div className="hidden md:block">
          {view === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onSelect={setSelectedProperty}
                />
              ))}
            </div>
          ) : (
            <MapView
              properties={filteredProperties}
              onPropertySelect={setSelectedProperty}
            />
          )}
        </div>

        {/* Mobile Tabs */}
        <div className="md:hidden">
          <Tabs defaultValue="grid" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="grid" className="gap-2">
                <LayoutGrid className="w-4 h-4" />
                Grid
              </TabsTrigger>
              <TabsTrigger value="map" className="gap-2">
                <Map className="w-4 h-4" />
                Map
              </TabsTrigger>
            </TabsList>
            <TabsContent value="grid">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onSelect={setSelectedProperty}
                  />
                ))}
              </div>
            </TabsContent>
            <TabsContent value="map">
              <MapView
                properties={filteredProperties}
                onPropertySelect={setSelectedProperty}
              />
            </TabsContent>
          </Tabs>
        </div>

        {/* Empty State */}
        {filteredProperties.length === 0 && (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold mb-2">No properties found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filters or search criteria
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setFilters({
                  priceRange: [0, 1000],
                  propertyTypes: [],
                  amenities: [],
                });
                setSearchQuery("");
              }}
            >
              Clear all filters
            </Button>
          </div>
        )}
      </main>
      {/* Property Details Modal */}
      <PropertyDetails
        property={selectedProperty}
        open={!!selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </div>
  );
}