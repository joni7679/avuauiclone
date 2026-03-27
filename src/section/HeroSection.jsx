import React from 'react'
import Button from '../components/Button'
import heroImg from "../assets/img/heroimg.png"

const HeroSection = () => {
    return (
        <>
            <section className="bg-[var(--bg-main)] h-screen w-full">
                <div className='container mx-auto flex item-center  px-4 md:px-8 md:py-4 py-2 h-full'>

                    <div className="h-full flex flex-col justify-center ">

                        <div className="inline-flex items-center gap-2    rounded-full ">
                           
                            <p className="text-[13px] bg-[#ECE2FA] px-3 py-2 rounded-2xl font-medium text-[#5B21B6]">
                                Energy Recruitment Reimagined
                            </p>
                        </div>
                        <h1 className="text-[52px] mt-5 leading-[64px] font-[700] text-[var(--text-primary)] mb-[20px]">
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
                                bg="bg-gradient-to-r from-[#8B5CF6] to-[#4C1D95]"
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