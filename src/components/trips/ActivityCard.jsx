import { Clock, DollarSign, Plus } from "lucide-react";
import Badge from "../ui/Badge";

const typeVariant = {
  sightseeing: "info",
  food:        "warning",
  adventure:   "accent",
  culture:     "success",
  shopping:    "default",
};

export default function ActivityCard({ activity, onAdd }) {
  return (
    <div className="bg-white border border-[#E5E9F2] rounded-2xl p-4 hover:border-[#006CE4]/30 hover:shadow-md transition-all duration-200 group">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-[#1A1A2E] font-bold text-sm truncate">
            {activity.name}
          </h3>
          <p className="text-xs text-[#6B7280] mt-0.5 font-medium">{activity.city || ""}</p>
        </div>
        <Badge label={activity.type} variant={typeVariant[activity.type] || "default"} />
      </div>

      <p className="text-xs text-[#6B7280] leading-relaxed mb-3 line-clamp-2">
        {activity.description}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs text-[#6B7280]">
          <span className="flex items-center gap-1 font-medium">
            <Clock size={12} className="text-[#006CE4]" />
            {activity.durationHours < 1
              ? `${activity.durationHours * 60}min`
              : `${activity.durationHours}hr`}
          </span>
          <span className="flex items-center gap-1 font-medium">
            <DollarSign size={12} className="text-[#00A651]" />
            {activity.cost === 0 ? "Free" : `$${activity.cost}`}
          </span>
        </div>
        {onAdd && (
          <button
            onClick={() => onAdd(activity)}
            className="flex items-center gap-1 px-3 py-1.5 bg-[#E8F1FD] text-[#006CE4] text-xs rounded-lg hover:bg-[#006CE4] hover:text-white transition-all duration-200 font-semibold"
          >
            <Plus size={12} /> Add
          </button>
        )}
      </div>
    </div>
  );
}
