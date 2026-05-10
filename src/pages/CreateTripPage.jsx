import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Upload, ImageIcon } from "lucide-react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import useTrips from "../hooks/useTrips";

// TODO: replace with API call — tripsAPI.create()

export default function CreateTripPage() {
  const navigate = useNavigate();
  const { addTrip } = useTrips();
  const fileRef = useRef(null);

  const [form, setForm] = useState({ name: "", description: "", startDate: "", endDate: "" });
  const [coverPreview, setCoverPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCoverPreview(URL.createObjectURL(file));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Trip name is required";
    if (!form.startDate) errs.startDate = "Start date is required";
    if (!form.endDate) errs.endDate = "End date is required";
    if (form.startDate && form.endDate && form.endDate < form.startDate)
      errs.endDate = "End date must be after start date";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    const newTrip = addTrip({ ...form, coverPhoto: coverPreview });
    setLoading(false);
    navigate(`/trips/${newTrip.id}/builder`);
  };

  return (
    <div className="min-h-screen bg-[#EEF2FF] p-4 md:p-8 flex flex-col items-center">
      <div className="w-full max-w-xl">
        {/* Back + Title */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-xl bg-white border border-[#E5E9F2] text-[#6B7280] hover:text-[#006CE4] hover:border-[#006CE4]/30 transition-all duration-200 shadow-sm"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-[#1A1A2E]">Plan a New Trip</h1>
            <p className="text-xs text-[#6B7280] font-medium mt-0.5">Fill in the details to get started</p>
          </div>
        </div>

        <div className="bg-white border border-[#E5E9F2] rounded-2xl p-6 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Trip Name"
              placeholder="e.g. European Summer 2025"
              value={form.name}
              onChange={set("name")}
              error={errors.name}
            />

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#374151] uppercase tracking-wider">
                Description
              </label>
              <textarea
                rows={3}
                placeholder="What's this trip about?"
                value={form.description}
                onChange={set("description")}
                className="w-full bg-[#F8FAFF] border border-[#E5E9F2] rounded-xl px-4 py-3 text-sm text-[#1A1A2E] placeholder-[#9CA3AF] outline-none focus:border-[#006CE4] focus:ring-2 focus:ring-[#006CE4]/15 hover:border-[#C7D4F0] transition-all duration-200 resize-none font-medium"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input label="Start Date" type="date" value={form.startDate} onChange={set("startDate")} error={errors.startDate} />
              <Input label="End Date" type="date" value={form.endDate} onChange={set("endDate")} error={errors.endDate} />
            </div>

            {/* Cover Photo */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#374151] uppercase tracking-wider">
                Cover Photo
              </label>
              <div
                onClick={() => fileRef.current?.click()}
                className="relative border-2 border-dashed border-[#C7D4F0] rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-[#006CE4] hover:bg-[#F0F7FF] transition-all duration-200 overflow-hidden"
                style={coverPreview ? { backgroundImage: `url(${coverPreview})`, backgroundSize: "cover", backgroundPosition: "center" } : {}}
              >
                {coverPreview && <div className="absolute inset-0 bg-black/40" />}
                <div className="relative z-10 flex flex-col items-center gap-2">
                  {coverPreview
                    ? <ImageIcon size={24} className="text-white" />
                    : <Upload size={24} className="text-[#006CE4]" />
                  }
                  <p className={`text-sm font-medium ${coverPreview ? "text-white" : "text-[#374151]"}`}>
                    {coverPreview ? "Click to change photo" : "Click to upload or drag & drop"}
                  </p>
                  <p className={`text-xs ${coverPreview ? "text-white/70" : "text-[#9CA3AF]"}`}>
                    PNG, JPG up to 10MB
                  </p>
                </div>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
              </div>
            </div>

            <Button type="submit" fullWidth disabled={loading} size="lg">
              {loading ? "Saving..." : "Save & Continue →"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
