import { ArrowBigLeft, FilterIcon } from "lucide-react";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import ListingCard from "../components/ListingCard";
import FilterSidebar from "../components/FilterSidebar";

const MarketPlace = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search");

  const [showFilter, setShowFilter] = useState(false);
  const [filter, setFilter] = useState({
    platform: null,
    maxPrice: 100000,
    minFollowers: 0,
    niche: null,
    verified: false,
    monetized: false,
  });
  const { listings } = useSelector((state) => state.listing);

  const filteredListings = listings.filter((listing) => {
    if (filter.platform && filter.platform.length > 0) {
      if (!filter.platform.includes(listing.platform)) return false;
    }
    if (filter.maxPrice) {
      if (listing.price > filter.maxPrice) return false;
    }
    if (filter.minFollowers) {
      if (listing.followers_count < filter.minFollowers) return false;
    }
    if (filter.niche?.length > 0) {
      if (!filter.niche.includes(listing.niche)) return false;
    }
    if (filter.verified && listing.verified !== filter.verified) return false;
    if (filter.monetized && listing.monetized !== filter.monetized)
      return false;
    if (search) {
      const trimed = search.trim();
      if (
        !listing.title.toLowerCase().includes(trimed.toLowerCase()) &&
        !listing.username.toLowerCase().includes(trimed.toLowerCase()) &&
        !listing.description.toLowerCase().includes(trimed.toLowerCase()) &&
        !listing.platform.toLowerCase().includes(trimed.toLowerCase()) &&
        !listing.niche.toLowerCase().includes(trimed.toLowerCase())
      )
        return false;
    }
    return true;
  });

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32">
      <div className="flex items-center justify-between text-slate-500">
        <button
          className="flex items-center gap-2 py-5"
          onClick={() => {
            navigate("/");
            scrollTo(0, 0);
          }}
        >
          <ArrowBigLeft className="size-4" />
          Back to Home
        </button>
        <button
          onClick={() => setShowFilter(true)}
          className="flex  sm:hidden items-center gap-2 py-5 "
        >
          <FilterIcon className={"size-4"} />
          Filters {showFilter ? " (open)" : ""}
        </button>
      </div>
      <div className=" relative flex items-start justify-between gap-5 lg:gap-8 pb-8">
        <FilterSidebar
          showFilter={showFilter}
          setShowFilter={setShowFilter}
          filter={filter}
          setFilter={setFilter}
        />

        <div className="flex-1 grid xl:grid-cols-2 gap-4">
          {filteredListings
            .sort((a, b) => (a.features ? -1 : b.features ? 1 : 0))
            .map((listing, index) => (
              <ListingCard key={index} listing={listing} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default MarketPlace;
