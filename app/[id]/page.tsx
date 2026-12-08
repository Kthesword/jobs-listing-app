import jobs from "../../datas/jobs.json";
import Link from "next/link";

interface DetailPageProps {
  params: Promise<{ id: string }>;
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

const aboutItems = [
  { key: "posted_on", label: "Posted On", icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
  { key: "deadline", label: "Deadline", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
  { key: "location", label: "Location", icon: "M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" },
  { key: "start_date", label: "Start Date", icon: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" },
  { key: "end_date", label: "End Date", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" },
];

const Detailspage = async ({ params }: DetailPageProps) => {
  const { id } = await params;
  const jobIndex = parseInt(id);

  if (isNaN(jobIndex)) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="text-5xl mb-4">❌</div>
        <h1 className="text-xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>Invalid job ID</h1>
        <Link href="/" className="text-sm font-medium" style={{ color: "#4640DE" }}>
          ← Back to listings
        </Link>
      </div>
    );
  }

  const job = jobs.job_postings[jobIndex];

  if (!job) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="text-5xl mb-4">🔍</div>
        <h1 className="text-xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>Job not found</h1>
        <Link href="/" className="text-sm font-medium" style={{ color: "#4640DE" }}>
          ← Back to listings
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {/* Back button */}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium mb-6 no-underline transition-colors hover:text-[#4640DE]"
        style={{ color: "var(--text-secondary)" }}
      >
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        Back to listings
      </Link>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main content */}
        <div className="flex-1">
          {/* Job header */}
          <div className="job-card p-6 mb-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center border border-gray-100 flex-shrink-0">
                <img className="w-12 h-12 object-contain" src={job.image} alt={`${job.company} logo`} />
              </div>
              <div>
                <h1 className="text-2xl font-bold m-0" style={{ color: "var(--text-primary)" }}>
                  {job.title}
                </h1>
                <div className="flex items-center gap-2 mt-1" style={{ color: "var(--text-secondary)" }}>
                  <span>{job.company}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {job.about.location}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="job-card p-6 mb-4">
            <h2 className="font-bold text-lg mb-3" style={{ color: "var(--text-primary)" }}>Description</h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-primary)" }}>
              {job.description}
            </p>
          </div>

          {/* Responsibilities */}
          <div className="job-card p-6 mb-4">
            <h2 className="font-bold text-lg mb-3" style={{ color: "var(--text-primary)" }}>Responsibilities</h2>
            <ul className="space-y-2.5">
              {job.responsibilities.map((r, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--text-primary)" }}>
                  <svg width="18" height="18" fill="none" stroke="#56CDAD" strokeWidth="2" viewBox="0 0 24 24" className="mt-0.5 flex-shrink-0">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="leading-relaxed">{r}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Ideal Candidate */}
          <div className="job-card p-6 mb-4">
            <h2 className="font-bold text-lg mb-3" style={{ color: "var(--text-primary)" }}>Ideal Candidate</h2>
            <ul className="space-y-2 text-sm" style={{ color: "var(--text-primary)" }}>
              {job.ideal_candidate.traits.map((t, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4640DE] mt-2 flex-shrink-0" />
                  <span className="leading-relaxed">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* When & Where */}
          <div className="job-card p-6">
            <h2 className="font-bold text-lg mb-3" style={{ color: "var(--text-primary)" }}>When &amp; Where</h2>
            <div className="flex items-start gap-2.5 text-sm" style={{ color: "var(--text-primary)" }}>
              <svg width="18" height="18" fill="none" stroke="#4640DE" strokeWidth="2" viewBox="0 0 24 24" className="mt-0.5 flex-shrink-0">
                <path d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="leading-relaxed">{job.when_where}</span>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:w-80 flex-shrink-0">
          {/* About */}
          <div className="job-card p-6 mb-4">
            <h2 className="font-bold text-lg mb-4" style={{ color: "var(--text-primary)" }}>About</h2>
            <div className="space-y-4">
              {aboutItems.map((item) => (
                <div key={item.key} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full border flex items-center justify-center flex-shrink-0" style={{ borderColor: "var(--border)" }}>
                    <svg width="18" height="18" fill="none" stroke="#4640DE" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path d={item.icon} />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{item.label}</p>
                    <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                      {(job.about as Record<string, unknown>)[item.key] as string}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className="job-card p-6 mb-4">
            <h2 className="font-bold text-lg mb-3" style={{ color: "var(--text-primary)" }}>Categories</h2>
            <div className="flex flex-wrap gap-2">
              {job.about.categories.map((cat, i) => (
                <span
                  key={i}
                  className={`badge ${categoryStyles[cat] || "bg-gray-100 text-gray-600"}`}
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>

          {/* Required Skills */}
          <div className="job-card p-6">
            <h2 className="font-bold text-lg mb-3" style={{ color: "var(--text-primary)" }}>Required Skills</h2>
            <div className="flex flex-wrap gap-2">
              {job.about.required_skills.map((skill, i) => (
                <span key={i} className="badge bg-[#F8F8FD] text-[#4640DE]">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detailspage;
