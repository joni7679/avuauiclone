import React from 'react'
import Button from '../components/Button'
import heroImg from "../assets/img/heroimg.png"

const HeroSection = () => {
    return (
        <>
            <section className="bg-[var(--bg-main)] h-screen w-full">
                <div className='container mx-auto flex item-center  px-4 md:px-15 md:py-4 py-2 h-full'>

                    <div className="h-full flex flex-col justify-center ">

                        <div className="inline-flex items-center gap-3  px-3.5 py-2 rounded-full">


                            <div className="w-7 h-7 flex items-center justify-center rounded-lg bg-[#E9DDF9]">
                                <svg
                                    className="w-4 h-4 text-[#7C3AED]"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M12 3l1.5 3.5L17 8l-3.5 1.5L12 13l-1.5-3.5L7 8l3.5-1.5L12 3z"
                                    />
                                </svg>
                            </div>
                            <p className="text-[13px] font-medium text-[#1F2937] leading-none bg-[#E9DDF9] px-3.5 py-2 rounded">
                                Energy Recruitment Reimagined
                            </p>

                        </div>
                        <h1 className="text-[45px] mt-5 leading-[58px] font-[700] text-[var(--text-primary)] mb-[20px] font-[]">
                            Power the Future.
                            <br />
                            Transform{" "}
                            <span className="text-[var(--primary)]">Energy</span> Hiring.
                        </h1>

                        <p className="text-[18px] leading-[26px] text-[var(--text-secondary)] mt-5 max-w-[620px]">
                            From oil & gas to renewables, nuclear to hydrogen—connect specialized
                            energy talent with critical projects.
                        </p>


                        <div className="flex items-center gap-3 mt-10">
                            <Button
                                text="Hire Contractors"
                                textColor="text-white"
                                bg="bg-gradient-to-r from-(--primary) to-(--primary-dark)"
                            />
                            <Button
                                text="Build Your Energy Resume"
                                bg="bg-[#ECE2FA]"
                                textColor="text-[var(--text-primary)]"
                            />
                        </div>

                    </div>

                    <div>
                        <img src={heroImg} alt="" />
                    </div>

                </div>
            </section>
        </>
    )
}

export default HeroSection