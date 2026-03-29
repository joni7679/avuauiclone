import { ThumbsUp } from "lucide-react";
import { topbarData } from "../data/topbarData";

const TopBar = () => {
    return (
        <div className="bg-[var(--primary-dark)] text-white text-sm py-5 px-2">
            <div>
                <div className="flex items-center  justify-between w-[800px] mx-auto">
                    {
                        topbarData.map((val, i) => {
                            const { text, icon, type } = val
                            const Icon = icon
                            return (
                                <div key={i} className="flex items-center gap-1" >
                                    {type === "icon" ? (
                                        <Icon className="w-4 h-4" />
                                    ) : (
                                        <img src={icon} alt="star" className="" />
                                    )}
                                    <span className="text-sm">{text}</span>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    );
};

export default TopBar;