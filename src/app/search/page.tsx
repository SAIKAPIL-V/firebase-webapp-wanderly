import { listings } from '@/lib/dummy-data';
import { ListingCard } from '@/components/listing-card';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"


function Filters() {
  const countries = Array.from(new Set(listings.map(l => l.location.split(', ')[1])));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <h4 className="font-semibold">Country</h4>
          <Select>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="All Countries" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Countries</SelectItem>
              {countries.map(country => (
                <SelectItem key={country} value={country.toLowerCase()}>{country}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Separator />
        <div className="space-y-3">
          <h4 className="font-semibold">Listing Type</h4>
          <div className="flex items-center space-x-2">
            <Checkbox id="type-tour" />
            <Label htmlFor="type-tour">Tours</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="type-hotel" />
            <Label htmlFor="type-hotel">Hotels</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="type-package" />
            <Label htmlFor="type-package">Packages</Label>
          </div>
        </div>
        <Separator />
        <div className="space-y-4">
          <h4 className="font-semibold">Price Range</h4>
          <Slider defaultValue={[25000]} max={300000} step={1000} />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>₹0</span>
            <span>₹300000+</span>
          </div>
        </div>
        <Separator />
        <div className="space-y-3">
          <h4 className="font-semibold">Rating</h4>
          <div className="flex items-center space-x-2">
            <Checkbox id="rating-5" />
            <Label htmlFor="rating-5">5 stars</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="rating-4" />
            <Label htmlFor="rating-4">4 stars & up</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="rating-3" />
            <Label htmlFor="rating-3">3 stars & up</Label>
          </div>
        </div>
        <Button className="w-full">Apply Filters</Button>
      </CardContent>
    </Card>
  );
}

export default function SearchPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-headline font-bold">
          Search Results
        </h1>
        <p className="mt-2 text-muted-foreground md:text-lg">
          We found {listings.length} amazing places for you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <div className="sticky top-20">
            <Filters />
          </div>
        </aside>

        <main className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {listings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
