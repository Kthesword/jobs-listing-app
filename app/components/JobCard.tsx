import React from "react";

interface JobType {
  icon?: string;
  title: string;
  location: string;
  description: string;
  company: string;
  categories?: string[];
  skills?: string[];
}

const categoryStyles: Record<string, string> = {
  Marketing: "bg-[#FFB8361A] text-[#FFB836]",
  Design: "bg-[#56CDAD1A] text-[#56CDAD]",
  IT: "bg-red-50 text-red-500",
  Development: "bg-emerald-50 text-emerald-600",
  Art: "bg-orange-50 text-orange-500",
  "Data Science": "bg-purple-50 text-purple-600",
  Analytics: "bg-pink-50 text-pink-500",
  "Customer Service": "bg-blue-50 text-blue-500",
  Support: "bg-amber-50 text-amber-600",
};

const JobCard = ({
  icon,
  title,
  location,
  description,
  company,
  categories = [],
  skills = [],
}: JobType) => {
  return (
    <div className="job-card p-5 sm:p-6 flex flex-col sm:flex-row gap-4 max-w-4xl mx-auto w-full">
      {/* Icon */}
      <div className="flex-shrink-0">
        <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center border border-gray-100">
          {icon ? (
            <img className="w-10 h-10 object-contain" src={icon} alt={`${company} logo`} />
          ) : (
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-lg"
              style={{ background: "linear-gradient(135deg, #4640DE, #7B61FF)" }}
            >
              {company.charAt(0)}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col gap-2 min-w-0">
        <div>
          <h2 className="font-semibold text-lg m-0" style={{ color: "var(--text-primary)" }}>
            {title}
          </h2>
          <div className="flex items-center gap-2 mt-1" style={{ color: "var(--text-secondary)" }}>
            <span className="text-sm">{company}</span>
            <span className="text-xs">•</span>
            <span className="text-sm flex items-center gap-1">
              <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {location}
            </span>
          </div>
        </div>

        <p className="text-sm leading-relaxed mt-1 line-clamp-2" style={{ color: "var(--text-primary)" }}>
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-2">
          {categories.map((cat, i) => (
            <span
              key={`cat-${i}`}
              className={`badge ${categoryStyles[cat] || "bg-gray-100 text-gray-600"}`}
            >
              {cat}
            </span>
          ))}
          {categories.length > 0 && skills.length > 0 && (
            <span className="w-px h-5 self-center" style={{ background: "var(--border)" }} />
          )}
          {skills.slice(0, 3).map((skill, i) => (
            <span
              key={`skill-${i}`}
              className="badge bg-[#F8F8FD] text-[#4640DE]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JobCard;
