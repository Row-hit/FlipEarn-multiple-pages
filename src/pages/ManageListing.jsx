import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Loader2Icon, Section, Upload } from "lucide-react";

const ManageListing = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { userListings } = useSelector((state) => state.listing);

  const [loadingListing, setLoadingListing] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    platform: "",
    username: "",
    followers_count: "",
    engagement_rate: "",
    monthly_views: "",
    niche: "",
    price: "",
    description: "",
    verified: false,
    monetized: false,
    country: "",
    age_range: "",
    images: [],
  });

  const platforms = [
    "youtube",
    "instagram",
    "tiktok",
    "facebook",
    "twitter",
    "linkedin",
    "pinterest",
    "snapchat",
    "twitch",
    "discord",
  ];

  const niches = [
    "lifestyle",
    "fitness",
    "food",
    "travel",
    "tech",
    "gaming",
    "fashion",
    "beauty",
    "buisness",
    "education",
    "entertainment",
    "music",
    "art",
    "sport",
    "health",
    "finance",
    "other",
  ];
  const ageRanges = [
    "13-17 years",
    "18-24 years",
    "25-34 years",
    "35-44 years",
    "45-54 years",
    "55+ years",
    "mixed ages",
  ];

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files);
    if (!files.length) return;
    if (files.length && formData.images.length >= 5)
      return toast.error("You can add up to 5 images");

    setFormData((prev) => ({ ...prev, images: [...prev.images, ...files] }));
  };

  const removeImages = (indexToRemove) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== indexToRemove),
    }));
  };
  // listing edit using id

  useEffect(() => {
    if (!id) return;

    setIsEditing(true);
    setLoadingListing(true);
    const listing = userListings.find((user, i) => user.id === id);
    if (listing) {
      setFormData(listing);
      setLoadingListing(false);
    } else {
      toast.error("Listing Not Found");
      navigate("/my-listings");
    }
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  useEffect(() => {
    console.log(formData.images);
  }, [formData.images]);

  if (loadingListing)
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2Icon className="size-7 animate-spin text-indigo-600" />
      </div>
    );
  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            {isEditing ? "Edit Listing" : "List Your Account"}
          </h1>
          <p className="text-gray-600 mt-2">
            {isEditing
              ? "Update your existing account listing"
              : "Create a mock listing to display your account info"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic info   */}

          <SectionD title={"Basic Information"}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                label={"Listing Title"}
                type="text"
                placeholder={"e.g., Premium Travel Instagram Account"}
                value={formData.title}
                onChange={(v) => handleInputChange("title", v)}
                required
              />
              <SelectField
                label="platform"
                options={platforms}
                value={formData.platform}
                onChange={(v) => handleInputChange("platform", v)}
                required
              />
              <InputField
                label={"Username/Handle"}
                type="text"
                placeholder={"@username"}
                value={formData.username}
                onChange={(v) => handleInputChange("username", v)}
                required
              />
              <SelectField
                label="Niche/Category"
                options={niches}
                value={formData.niche}
                onChange={(v) => handleInputChange("niche", v)}
                required
              />
            </div>
          </SectionD>

          {/* metrics  */}

          <SectionD title={"Account Metrics"}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <InputField
                label={"Followers Count"}
                type="number"
                placeholder={"00000"}
                min={0}
                value={formData.followers_count}
                onChange={(v) => handleInputChange("followers_count", v)}
                required
              />
              <InputField
                label={"Engagement Rate (%)"}
                type="number"
                placeholder={"0"}
                min={0}
                max={100}
                value={formData.engagement_rate}
                onChange={(v) => handleInputChange("engagement_rate", v)}
              />
              <InputField
                label={"Monthly Views/Impressions "}
                type="number"
                placeholder={"00000"}
                min={0}
                onChange={(v) => handleInputChange("monthly_views", v)}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <InputField
                label={"Primary Audience Country"}
                type="text"
                placeholder={" country name..."}
                value={formData.country}
                onChange={(v) => handleInputChange("country", v)}
              />
              <SelectField
                label="Primary Audience Age Range"
                options={ageRanges}
                value={formData.age_range}
                onChange={(v) => handleInputChange("age_range", v)}
              />
            </div>
            <div className="space-y-3">
              <CheckboxField
                label={"Account is verified on the platform"}
                checked={formData.verified}
                onChange={(v) => handleInputChange("verified", v)}
              />
              <CheckboxField
                label={"Account is monetized"}
                checked={formData.monetized}
                onChange={(v) => handleInputChange("monetized", v)}
              />
            </div>
          </SectionD>

          <SectionD title={"Pricing & Description"}>
            <div className="grid grid-cols-1   gap-6 mb-6">
              <InputField
                label={"Asking Price (USD)"}
                type="number"
                placeholder={"0000"}
                min={0}
                value={formData.price}
                onChange={(v) => handleInputChange("price", v)}
                required
              />
              <TextareaField
                label="Description"
                value={formData.description}
                onChange={(v) => handleInputChange("description", v)}
                required
              />
            </div>
          </SectionD>
          {/* images  */}
          <SectionD title="Screenshots & Proof">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <input
                type="file"
                id="images"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <label
                htmlFor="images"
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                Choose Files{" "}
              </label>
              <p className="text-sm text-gray-500 mt-3">
                Upload screenshots or proof of account analytics
              </p>
            </div>
            {formData.images?.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 ">
                {formData.images?.map((image, index) => {
                  console.log(image);
                  return (
                    <div className="relative" key={index}>
                      <img
                        src={
                          typeof image === "string"
                            ? image
                            : URL.createObjectURL(image)
                        }
                        alt={`image-${index + 1}`}
                        className="w-full h-24 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => removeImages(index)}
                        className=" absolute -top-2 -right-2 size-6 bg-red-600 text-white rounded-full"
                      >
                        x
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </SectionD>
          <div className="flex justify-end gap-3 text-sm">
            <button
              onClick={() => navigate(-1)}
              type="button"
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              {" "}
              Cancel
            </button>
            <button
              type="button"
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              {isEditing ? "Update Listing" : "Create Listing"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const SectionD = ({ title, children }) => (
  <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
    <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
    {children}
  </div>
);

const InputField = ({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required = false,
  min = null,
  max = null,
}) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label} {required && <span className="text-red-500"> * </span>}{" "}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full px-3 py-1.5 text-gray-600 border rounded-md   focus:outline-none focus:ring-2 focus:ring-indigo-500 border-gray-300"
      />
    </div>
  );
};

const SelectField = ({ label, options, value, onChange, required = false }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label} {required && <span className="text-red-500"> * </span>}{" "}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-1.5 text-gray-600 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 border-gray-300"
        required={required}
      >
        <option value=" "> Select...</option>
        {options.map((option, i) => (
          <option key={i} value={option}>
            {String(option[0]).toUpperCase() + option.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
};

const CheckboxField = ({ label, checked, onChange, required = -false }) => {
  return (
    <label className="flex items-center space-x-2 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="size-4"
        required={required}
      />
      <span className="text-sm text-gray-700">{label}</span>
    </label>
  );
};

const TextareaField = ({ label, value, onChange, required = false }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <textarea
        rows={5}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className=" w-full px-3 py-1.5 text-gray-600 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 border-gray-300"
        required={required}
      />
    </div>
  );
};
export default ManageListing;
