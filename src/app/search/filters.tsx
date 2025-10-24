'use client';

import { listings } from '@/lib/dummy-data';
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
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function Filters() {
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
