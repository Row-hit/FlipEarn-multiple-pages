import { useNavigate } from "react-router-dom";
import { platformIcons } from "../assets/assets";
import { ChartLine, MapPin, Users, Verified } from "lucide-react";

const ListingCard = ({ listing }) => {
  const navigate = useNavigate();
  return (
    <>
      {" "}
      <div className=" p-4 flex flex-col justify-between    hover:scale-[1.02] transition-all duration-200 ease-in-out    gap-3  relative bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-md  hover:shadow-lg ">
        {listing.featured && (
          <h6 className="text-center text-white -mt-4 -mx-4    bg-linear-65 to-purple-500 from-pink-500 py-1  text-xs font-semibold">
            FEATURED
          </h6>
        )}
        <div className="flex justify-between  ">
          <div className="flex gap-2">
            {platformIcons[`${listing.platform}`]}
            <span>
              <h2 className="font-semibold"> {listing.title}</h2>
              <p className="text-gray-500">{`@${listing.username} - ${listing.platform}`}</p>
            </span>
          </div>
          <span>{listing.verified && <Verified color="green" />}</span>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex   items-center gap-5     justify-between">
            <div className="flex items-center gap-1">
              <Users className="text-gray-400 size-7" />
              <h3 className="text-gray-500 text-sm ml-1">
                <span className="text-lg font-semibold text-gray-700 tracking-wider">
                  {" "}
                  {listing.followers_count.toLocaleString()}
                </span>{" "}
                Followers
              </h3>
            </div>
            <span className="flex gap-1 md:mr-40">
              <ChartLine className="text-gray-400" />
              <span className="text-gray-500 text-sm ml-1">
                <span className="text-green-600 text-lg font-semibold">
                  {" "}
                  {listing.engagement_rate}%
                </span>{" "}
                Engagement Rate
              </span>
            </span>
          </div>
          <div className="flex gap-4 text-xs items-center ">
            <span className="bg-pink-100 px-3 py-1 text-pink-700 font-semibold rounded-full capitalize">
              {listing.niche}
            </span>
            <span className="flex gap-1 text-gray-400 items-center">
              <MapPin className="" />
              {listing.country}{" "}
            </span>
          </div>
          <p className="text-sm text-gray-600/95">{listing.description}</p>
        </div>
        <div className="flex justify-between px-2 py-4">
          <p className="flex items-baseline gap-2 text-xs text-gray-500">
            <span className="text-2xl text-gray-800 font-semibold tracking-wider ">
              $ {listing.price.toLocaleString()}
            </span>{" "}
            USD
          </p>
          <button
            onClick={() => {
              navigate(`/listings/${listing.id}`);
              scrollTo(0, 0);
            }}
            className="bg-blue-700 text-white px-2  sm:px-5 sm:py-2 rounded-lg"
          >
            More Details
          </button>
        </div>
      </div>
    </>
  );
};

export default ListingCard;
