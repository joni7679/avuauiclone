
import {
    Building2,
    Briefcase,
    Globe,
    ShieldCheck,
    FileText,
    Folder,
    TrendingDown,
} from "lucide-react";

export const sections = [
    {
        title: "For Energy Employers",
        border: "border-purple-500",
        icon: Building2,
        description:
            "Whether you're managing upstream oil and gas operations, commissioning nuclear facilities, developing renewable energy projects, or maintaining power infrastructure, avua accelerates your talent acquisition...",
        features: [
            {
                icon: TrendingDown,
                title: "85%",
                desc: "Reduction in time-to-hire",
                big: true,
            },
            {
                icon: Globe,
                title: "Access global talent",
                desc: "Across all energy sectors",
            },
            {
                icon: FileText,
                title: "Lower recruitment costs",
                desc: "Compared to traditional agencies",
            },
            {
                icon: ShieldCheck,
                title: "Ensure compliance",
                desc: "With automated documentation",
            },
        ],
    },
    {
        title: "For Energy Professionals",
        border: "border-blue-500",
        icon: Briefcase,
        description:
            "From early-career project managers to experienced civil engineers, avua connects you with opportunities aligned to your expertise...",
        features: [
            {
                icon: Briefcase,
                title: "Direct access",
                desc: "To verified employers",
            },
            {
                icon: Globe,
                title: "Industry-specific resume tools",
                desc: "For technical roles",
            },
            {
                icon: Folder,
                title: "Project-based opportunities",
                desc: "With clear requirements",
            },
            {
                icon: FileText,
                title: "Career development resources",
                desc: "For energy professionals",
            },
        ],
    },
];