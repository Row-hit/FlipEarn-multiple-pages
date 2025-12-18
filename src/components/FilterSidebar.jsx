import { ChevronDown, ChevronUp, Filter, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const FilterSidebar = ({ showFilter, setShowFilter, filter, setFilter }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");

  const navigate = useNavigate();

  const onSearchChange = (e) => {
    if (e.target.value) {
      setSearchParams({ search: e.target.value });
      setSearch(e.target.value);
    } else {
      navigate("/marketplace");
      setSearch("");
    }
  };

  const [expandSection, setExpandSection] = useState({
    platform: true,
    price: true,
    followers: true,
    niche: true,
    status: true,
  });

  const toggleSection = (section) => {
    setExpandSection((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const onFilterChanged = (e, platformValue) => {
    const { checked } = e.target;

    let updatedPlatform = filter.platform ? [...filter.platform] : [];
    if (checked) {
      updatedPlatform.push(platformValue);
    } else {
      updatedPlatform = updatedPlatform.filter(
        (item) => item !== platformValue
      );
    }
    setFilter((prev) => ({
      ...prev,
      platform: updatedPlatform.length > 0 ? updatedPlatform : null,
    }));
  };

  const onClearFilter = () => {
    if (search) navigate("/marketplace");
    setFilter({
      platform: null,
      maxPrice: 100000,
      minFollowers: 0,
      niche: null,
      verified: false,
      monetized: false,
    });
  };
  const platforms = [
    { name: "YouTube", value: "youtube" },
    { name: "Instagram", value: "instagram" },
    { name: "TikTok", value: "tiktok" },
    { name: "Twitter", value: "twitter" },
    { name: "Facebook", value: "facebook" },
    { name: "linkedin", value: "linkedin" },
    { name: "Twitch", value: "twitch" },
    { name: "discord", value: "discord" },
  ];

  const niches = [
    { value: "lifestyle", label: "Lifestyle" },
    { value: "fitness", label: "Fitness" },
    { value: "food", label: "Food" },
    { value: "travel", label: "Travel" },
    { value: "tech", label: "Technology" },
    { value: "fashion", label: "Fashion" },
    { value: "gaming", label: "Gaming" },
    { value: "beauty", label: "Beauty" },
    { value: "business", label: "Business" },
    { value: "education", label: "Education" },
    { value: "entertainment", label: "Entertainment" },
    { value: "music", label: "Music" },
    { value: "art", label: "Art" },
    { value: "sports", label: "Sports" },
    { value: "health", label: "Health" },
    { value: "finance", label: "Finance" },
  ];
  useEffect(() => {
    console.log("filter changed", filter);
  }, [filter]);

  return (
    <div
      className={` ${
        showFilter ? "max-sm:fixed" : "max-sm:hidden"
      } max-sm:inset-0 z-100 max-sm:h-screen max-sm:overflow-scroll bg-white rounded-lg shadow-sm border border-gray-200 h-fit sticky top-24 md:min-w-[300px] `}
    >
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-gray-700">
            <Filter className="size-4" />
            <h3 className="font-semibold">Filters </h3>
          </div>
          <div className="flex items-center gap-2">
            <X
              onClick={onClearFilter}
              className="size-6 text-gray-500 hover:text-gray-700 p-1 hover:bg-gray-100 rounded transition-colors cursor-pointer"
            />
            <button
              onClick={() => setShowFilter(false)}
              className="sm:hidden text-sm border text-gray-700 px-3 py-1 rounded "
            >
              Apply
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6 overflow-y-scroll no-scrollbar sm:max-h-[calc(100vh-200px)]">
        {/* search bar    */}
        <div className="flex items-center justify-between">
          <input
            type="text"
            placeholder="Search by username, platform, niche,etc."
            className="w-full text-sm px-3 py-2 border border-gray-300 rounded-lg outline indigo-500"
            value={search}
            onChange={onSearchChange}
          />
        </div>
        {/* platform filter   */}
        <div>
          <button
            onClick={() => toggleSection("platform")}
            className="flex justify-between items-center w-full mb-3"
          >
            <label className="text-sm font-medium text-gray-800">
              Platform
            </label>
            <ChevronDown
              className={`  size-4 transition-all ${
                expandSection.platform ? "rotate-180" : ""
              }`}
            />
          </button>
          {expandSection.platform && (
            <div className="flex flex-col gap-2 ">
              {platforms.map((platform) => (
                <label
                  key={platform.name}
                  className="flex gap-3 items-center text-gray-700 text-sm"
                >
                  <input
                    type="checkbox"
                    checked={filter.platform?.includes(platform.value) || false}
                    onChange={(e) => onFilterChanged(e, platform.value)}
                  />
                  <span> {platform.value}</span>
                </label>
              ))}
            </div>
          )}
        </div>
        {/* Price Range   */}
        <div>
          <button
            onClick={() => toggleSection("price")}
            className="flex justify-between items-center w-full mb-3"
          >
            <label className="text-sm font-medium text-gray-800">
              Price Range
            </label>
            <ChevronDown
              className={`  size-4 transition-all ${
                expandSection.price ? "rotate-180" : ""
              }`}
            />
          </button>
          {expandSection.price && (
            <div className="flex flex-col gap-2  ">
              <input
                type="range"
                min={0}
                max={100000}
                step={"100"}
                value={filter.maxPrice || 100000}
                onChange={(e) =>
                  setFilter((prev) => ({ ...prev, maxPrice: e.target.value }))
                }
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none
                cursor-pointer accent-indigo-600"
              />
              <p className="flex justify-between">
                <span>$ 0</span>
                <span>$ {(filter.maxPrice || 100000).toLocaleString()}</span>
              </p>
            </div>
          )}
        </div>
        {/* Followers Range   */}
        <div>
          <button
            onClick={() => toggleSection("followers")}
            className="flex justify-between items-center w-full mb-3"
          >
            <label className="text-sm font-medium text-gray-800">
              Minimum Followers
            </label>
            <ChevronDown
              className={`  size-4 transition-all ${
                expandSection.followers ? "rotate-180" : ""
              }`}
            />
          </button>
          {expandSection.followers && (
            <select
              value={filter.minFollowers?.toString() || "0"}
              onChange={(e) =>
                setFilter((prev) => ({
                  ...prev,
                  minFollowers: parseInt(e.target.value) || 0,
                }))
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-700 outline-indigo-500"
            >
              <option value="0">Any Amount</option>
              <option value="1000">1K+</option>
              <option value="5000">5K+</option>
              <option value="10000">10K+</option>
              <option value="50000">50K+</option>
              <option value="100000">100K+</option>
              <option value="500000">500K+</option>
              <option value="1000000">1M+</option>
            </select>
          )}
        </div>
        {/* Niche   */}
        <div>
          <button
            onClick={() => toggleSection("niche")}
            className="flex justify-between items-center w-full mb-3"
          >
            <label className="text-sm font-medium text-gray-800">Niche</label>
            <ChevronDown
              className={`  size-4 transition-all ${
                expandSection.niche ? "rotate-180" : ""
              }`}
            />
          </button>
          {expandSection.niche && (
            <select
              value={filter.niche || ""}
              onChange={(e) =>
                setFilter((prev) => ({
                  ...prev,
                  niche: e.target.value || null,
                }))
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-700 outline-indigo-500"
            >
              <option value="">All Niches </option>
              {niches?.map((niche) => (
                <option key={niche.value} value={niche.value}>
                  {niche.label}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Account Status   */}
        <div>
          <button
            onClick={() => toggleSection("status")}
            className="flex justify-between items-center w-full mb-3"
          >
            <label className="text-sm font-medium text-gray-800">
              Account Status
            </label>
            <ChevronDown
              className={`  size-4 transition-all ${
                expandSection.status ? "rotate-180" : ""
              }`}
            />
          </button>
          {expandSection.status && (
            <div className="flex flex-col gap-2 ">
              <label className="flex gap-3 items-center text-gray-700 text-sm">
                <input
                  type="checkbox"
                  checked={filter.verified || false}
                  onChange={(e) =>
                    setFilter((prev) => ({
                      ...prev,
                      verified: e.target.checked,
                    }))
                  }
                />
                <span>Verified accounts only</span>
              </label>

              <label className="flex gap-3 items-center text-gray-700 text-sm">
                <input
                  type="checkbox"
                  checked={filter.monetized || false}
                  onChange={(e) =>
                    setFilter((prev) => ({
                      ...prev,
                      monetized: e.target.checked,
                    }))
                  }
                />
                <span>Monetized accounts only</span>
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
