import React from "react";
import { Briefcase, Building2, Globe, TrendingDown, ShieldCheck, UserCheck, FileText, Layers, GraduationCap } from "lucide-react";
import { sections } from "../data/contentwrapperdata";


export default function EnergyRecruitment() {
    return (
        <section className="w-full min-h-screen  flex items-center justify-center px-4 md:px-8 py-20 font-[Inter]">
            <div className="max-w-7xl w-full text-center">

                <div className="grid md:grid-cols-2 gap-8 mt-16">
                    {Object.values(sections).map((section, index) => (
                        <Card key={index} section={section} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function Card({ section }) {
    const Icon = section.icon;

    return (
        <div className="relative bg-white rounded-2xl p-8 text-left shadow-sm border border-gray-100 hover:shadow-lg transition duration-300">
            <div
                className="absolute inset-0 rounded-2xl border-t-4"
                style={{ borderColor: section.accent }}
            ></div>

            <div className="flex items-center gap-3 mb-5 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
                    <Icon size={18} className="text-gray-600" />
                </div>
                <h3 className="text-xl font-semibold text-[#111827]">{section.title}</h3>
            </div>

            <p className="text-[#6b7280] text-sm leading-relaxed mb-6 relative z-10">
                {section.desc}
            </p>

            <div className="grid grid-cols-2 gap-4 relative z-10">
                {section.features.map((item, i) => (
                    <Feature key={i} item={item} />
                ))}
            </div>
        </div>
    );
}

function Feature({ item }) {
    const Icon = item.icon;

    return (
        <div className="bg-[#f9fafb] p-4 rounded-xl border border-gray-100 flex gap-3 items-start hover:shadow-sm transition duration-200 hover:-translate-y-1">
            <div className="mt-1 text-orange-500">
                <Icon size={16} />
            </div>
            <div>
                <h4 className="font-medium text-[#111827] text-sm">{item.title}</h4>
                <p className="text-xs text-[#6b7280] mt-1 leading-relaxed">{item.desc}</p>
            </div>
        </div>
    );
}
