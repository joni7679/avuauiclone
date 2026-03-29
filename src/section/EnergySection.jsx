import { sections } from "../data/contentwrapperdata";
import EnergyRecruitment from "./EnergyRecruitment";

export default function EnergySection() {
    return (
        <section className="bg-white py-14 md:py-20 px-4 relative">
            <div className="max-w-[1200px] mx-auto text-center">
                <p className="text-(--primary) font-light font-[Poppins-regular] text-[14px] mb-2 shadow-[0_-4px_20px_rgba(0,0,0,0.02)]">
                    Why avua?
                </p>
                <h1 className="text-[28px] md:text-[42px] font-bold text-gray-900 leading-tight">
                    The Future of{" "}
                    <span className="text-(--primary)">Energy</span>
                    <br />
                    Recruitment
                </h1>
                <p className="text-(--text-light) font-light font-[Poppins-regular]  text-[14px] md:text-sm mt-4 max-w-[700px] mx-auto ">
                    avua transforms how energy companies hire and how energy professionals build careers.
                    Our AI-powered platform addresses the unique challenges of the energy sector.
                </p>
            </div>
            <EnergyRecruitment />
        </section>
    );
}

