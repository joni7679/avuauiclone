import StepCard from "../components/StepCard";
import { stepsData } from "../data/stepsData";
import grap from "../../src/assets/img/Overlay+Blur.png"

export default function HireEnergySection() {
    return (
        <section className="w-full bg-white py-20 px-6 md:px-12 lg:px-20 relative">
            <img src={grap} alt=""  className="absolute left-3 top-[-9%]"/>
            <div className="text-center max-w-4xl mx-auto">
                <p className="text-[#7F1EFF] text-sm font-light mb-4 font-[Poppins-regular]">
                    For Employers
                </p>
                <h1 className="text-3xl md:text-4xl font-[Poppins] font-semibold text-(--text-primary) leading-tight">
                    Hire Energy Talent,
                    <br />
                    <span className="text-(--primary)">Powered</span> by AI
                </h1>
                <p className="text-(--text-light) font-[Poppins-regular] mt-6 text-sm md:text-sm">
                    Connect with specialized energy professionals through intelligent matching,
                    AI-driven screening, and streamlined contractor management.
                </p>
            </div>
            <div className="mt-20 relative">
                <div className="hidden md:block absolute top-10 left-0 w-full h-[1px] bg-gray-200"></div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                    {stepsData.map((step) => (
                        <StepCard key={step.id} step={step} />
                    ))}
                </div>
            </div>
        </section>
    );
}