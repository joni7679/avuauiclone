import { ThumbsUp } from "lucide-react";
import { topbarData } from "../data/topbarData";

const TopBar = () => {
    return (
        <div className="bg-[var(--primary-dark)] text-white text-sm py-5 px-2">
            <div>
                <div className="flex items-center  justify-between w-[800px] mx-auto">
                    {
                        topbarData.map((val, i) => {
                            const { text, icon } = val
                            const Icon = icon
                            return (
                                <div key={i} className="flex items-center gap-1" >
                                    <Icon  className=""/>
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