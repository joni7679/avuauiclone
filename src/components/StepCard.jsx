export default function StepCard({ step }) {
    const Icon = step.icon;

    return (
        <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 flex items-center justify-center rounded-full border-1 border-gray-200 bg-[#E2E8F0] shadow-sm z-10">
                <Icon className="w-7 h-7 text-(--primary)" strokeWidth={1.8} />
            </div>
            <h3 className="mt-6 font-semibold text-(--text-primary) text-lg">
                {step.id}. {step.title}
            </h3>
            <p className="text-(--text-light) font-[Poppins-regular] mt-6 font-light text-[13px] ">
                {step.description}
            </p>
        </div>
    );
}