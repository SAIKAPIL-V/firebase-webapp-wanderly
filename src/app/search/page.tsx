import { listings } from '@/lib/dummy-data';
import { ListingCard } from '@/components/listing-card';
import { Filters } from './filters';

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
