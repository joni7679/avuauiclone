import React from 'react';

const featuresData = [
    {
        id: 1,
        title: 'AI-Powered Matching',
        description: 'Intelligent algorithms match candidates to roles based on technical skills, certifications, and project experience',
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
    },
    {
        id: 2,
        title: 'Automated Screening',
        description: 'Conversational AI interviews assess technical competencies and safety compliance before human review',
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
    },
    {
        id: 3,
        title: 'Global Energy Access',
        description: 'Connect with specialized energy professionals worldwide across all sectors and project types',
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
        ),
    },
    {
        id: 4,
        title: 'Streamlined Hiring',
        description: 'Reduce time-to-hire with structured candidate profiles and end-to-end contractor management',
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        ),
    },
];

const FeatureSection = () => {
    return (

        <section className=" pt-12 pb-24 font-sans">

            <div className="bg-white rounded-t-[3.5rem] w-full h-screen max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pt-20 shadow-[0_-4px_20px_rgba(0,0,0,0.02)]">


                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-4xl
 md:text-[40px] font-semibold font-[Poppins]
 ext-(--text-primary) mb-3 tracking-tight">
                        Why the industry chooses <span className="text-(--primary)">avua</span>
                    </h2>
                    <p className="text-sm text-(--text-secondary) font-[Poppins-regular]">
                        We streamline the complex nature of construction hiring into a simple,<br className="hidden md:block" /> efficient workflow.
                    </p>
                </div>


                <div className="flex flex-col xl:flex-row items-center justify-center gap-4 lg:gap-5 w-full">
                    {featuresData.map((feature, index) => (
                        <div key={feature.id}>
                            <div className="bg-white rounded-[24px] p-7 w-full max-w-[300px] border-1 border-[#E2E8F0CC] shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex-1 min-h-[260px]">
                                <div className="w-11 h-11 rounded-xl bg-[#f5f3ff]  flex items-center justify-center mb-6 border-1 border-[#DBEAFE] ">
                                    <span className='feature-iocn '>
                                        {feature.icon}
                                    </span>
                                </div>
                                <h3 className="text-[16px] font-bold text-(---text-primary) mb-2.5 font-[Poppins]">
                                    {feature.title}
                                </h3>
                                
                                <p className="text-sm
 text-(--text-secondary) leading-[1.6] font-[Poppins-regular]">
                                    {feature.description}
                                </p>

                            </div>
                            
                        </div>
                        
                    ))}

                </div>
            </div>
        </section>
    );
};

export default FeatureSection;