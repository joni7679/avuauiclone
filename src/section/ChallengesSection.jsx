export default function ChallengeSection() {
    const employerChallenges = [
        {
            color: "#f97316",
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
            ),
            title: "Talent Shortage",
            desc: "Critical shortage of experienced engineers and specialized professionals.",
        },
        {
            color: "#8b5cf6",
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
                </svg>
            ),
            title: "Niche Requirements",
            desc: "Highly specific technical skills across multiple energy sub-sectors",
        },
        {
            color: "#fb923c",
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="2" width="14" height="20" rx="2" /><line x1="9" y1="7" x2="15" y2="7" /><line x1="9" y1="11" x2="15" y2="11" /><line x1="9" y1="15" x2="12" y2="15" />
                </svg>
            ),
            title: "Contract Complexity",
            desc: "Project-based workforce with varying contract lengths and requirements",
        },
        {
            color: "#3b82f6",
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
            ),
            title: "Global Competition",
            desc: "Competing worldwide for qualified, experienced energy professionals",
        },
        {
            color: "#eab308",
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                </svg>
            ),
            title: "Slow Processes",
            desc: "Extended time-to-hire delays critical project timelines and delivery",
        },
    ];

    const professionalChallenges = [
        {
            color: "#3b82f6",
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" /><line x1="8" y1="11" x2="14" y2="11" />
                </svg>
            ),
            title: "Scattered Opportunities",
            desc: "Difficulty finding relevant energy roles consolidated in one platform",
        },
        {
            color: "#0ea5e9",
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="16" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" />
                </svg>
            ),
            title: "Unclear Expectations",
            desc: "Inconsistent requirements across different energy sub-sectors",
        },
        {
            color: "#6366f1",
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
            ),
            title: "Resume Complexity",
            desc: "Structuring technical, project-based resumes for energy sector",
        },
        {
            color: "#8b5cf6",
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" /><line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                </svg>
            ),
            title: "Limited Visibility",
            desc: "Hard to connect with employers hiring for contract or project work",
        },
        {
            color: "#ef4444",
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <line x1="9" y1="12" x2="11" y2="14" /><line x1="15" y1="10" x2="11" y2="14" />
                </svg>
            ),
            title: "Compliance Navigation",
            desc: "Managing complex certifications and regulatory requirements",
        },
    ];

    const ChallengeItem = ({ color, icon, title, desc }) => (
        <div className="flex items-start gap-3 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3.5 hover:bg-white hover:shadow-sm transition-all duration-150">
            <div className="mt-0.5 shrink-0" style={{ color }}>{icon}</div>
            <div>
                <p className="text-sm font-semibold text-gray-800 leading-snug">{title}</p>
                <p className="text-[13px] text-gray-500 mt-1 leading-relaxed">{desc}</p>
            </div>
        </div>
    );

    const EmployerIcon = () => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
            <rect x="2" y="7" width="20" height="14" rx="2" />
            <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
            <line x1="12" y1="12" x2="12" y2="16" /><line x1="10" y1="14" x2="14" y2="14" />
        </svg>
    );

    const ProfessionalIcon = () => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
    );

    return (
        <section
            className="w-full min-h-screen flex items-center justify-center py-14 px-4 sm:px-6 lg:px-8"
            style={{ background: "#eeeef6", fontFamily: "system-ui, sans-serif" }}
        >
            <div className="w-full max-w-5xl mx-auto">

                {/* Header */}
                <div className="text-center mb-11">
                    <h1 className="text-[2.1rem] sm:text-[2.5rem] font-extrabold text-(--text-primary) leading-tight tracking-tight mb-3">
                        Energy Talent is Complex.{" "}
                        <span className="text-(--primary)">Hiring</span>{" "}
                        Shouldn't Be.
                    </h1>
                    <p className="text-[15px] text-gray-500 max-w-[580px] mx-auto leading-relaxed">
                        The global energy sector is transforming at unprecedented speed. Traditional recruitment methods can't keep
                        pace with the specialized, project-based nature of modern energy work.
                    </p>
                </div>

                {/* Two-column layout */}
                <div className="flex flex-col lg:flex-row items-stretch gap-0">

                    {/* Employer Card */}
                    <div className="flex-1 bg-white rounded-[20px] border border-gray-200 overflow-hidden relative shadow-sm">
                        <div
                            className="absolute top-0 left-7 right-7 h-[3px] rounded-b-md"
                            style={{ background: "linear-gradient(90deg,#7c3aed,#a78bfa)" }}
                        />
                        <div className="p-7 sm:p-8">
                            <div className="flex items-center gap-3 mb-6">
                                <EmployerIcon />
                                <h2 className="text-[18px] font-bold text-gray-900">Employer Challenges</h2>
                            </div>
                            <div className="flex flex-col gap-2.5">
                                {employerChallenges.map((item, i) => (
                                    <ChallengeItem key={i} {...item} />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* VS divider */}
                    <div className="hidden lg:flex flex-col items-center justify-center w-20 shrink-0">
                        <div className="flex-1 w-px bg-gray-300/70" />
                        <div
                            className="bg-white border border-gray-200 rounded-xl px-4 py-2 text-[13px] font-bold text-gray-500 tracking-wider my-2.5"
                            style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}
                        >
                            VS
                        </div>
                        <div className="flex-1 w-px bg-gray-300/70" />
                    </div>

                    {/* Mobile VS */}
                    <div className="flex lg:hidden items-center my-4 gap-3">
                        <div className="flex-1 h-px bg-gray-300/70" />
                        <div
                            className="bg-white border border-gray-200 rounded-xl px-4 py-2 text-[13px] font-bold text-gray-500 tracking-wider"
                            style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}
                        >
                            VS
                        </div>
                        <div className="flex-1 h-px bg-gray-300/70" />
                    </div>

                    {/* Professional Card */}
                    <div className="flex-1 bg-white rounded-[20px] border border-gray-200 overflow-hidden relative shadow-sm">
                        <div
                            className="absolute top-0 left-7 right-7 h-[3px] rounded-b-md"
                            style={{ background: "linear-gradient(90deg,#3b82f6,#93c5fd)" }}
                        />
                        <div className="p-7 sm:p-8">
                            <div className="flex items-center gap-3 mb-6">
                                <ProfessionalIcon />
                                <h2 className="text-[18px] font-bold text-gray-900">Professional Challenges</h2>
                            </div>
                            <div className="flex flex-col gap-2.5">
                                {professionalChallenges.map((item, i) => (
                                    <ChallengeItem key={i} {...item} />
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
