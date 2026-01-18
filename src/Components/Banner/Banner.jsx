import React from 'react';
import playStoreImg from '../../assets/playstore.png';
import appStoreImg from '../../assets/appstore.png';
import heroImg from '../../assets/hero.png';


const Banner = () => {
    return (
        <section className="w-full">

            {/* HERO SECTION */}
            <div className="max-w-7xl mx-auto px-6 pt-16 pb-24 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                    We Build <br />
                    <span className="text-purple-600">Productive</span> Apps
                </h1>

                <p className="mt-6 max-w-2xl mx-auto text-gray-500 text-sm md:text-base">
                    At HERO.IO, we craft innovative apps designed to make everyday life
                    simpler, smarter, and more exciting. Our goal is to turn your ideas
                    into digital experiences that truly make an impact.
                </p>

                {/* STORE BUTTONS */}
                <div className="mt-8 flex justify-center gap-4">
                    <button className="flex border p-2 rounded-lg hover:shadow-lg transition">
                        <a
                            href="https://play.google.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2"
                        >
                            <img
                                src={playStoreImg}
                                alt="Google Play"
                                className="h-6"
                            />
                            <h1 className="text-sm font-medium">Google Play</h1>
                        </a>
                    </button>


                    <button className="flex border p-2 rounded-lg hover:shadow-lg transition">
                        <a
                            href="https://www.apple.com/app-store/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2"

                        >
                            <img
                                src={appStoreImg}
                                alt="App Store"
                                className="h-6"
                            />
                            <h1 className="text-sm font-medium">App Store</h1>
                        </a>
                    </button>



                </div>

                {/* PHONE IMAGE */}
                <div className="mt-16 flex justify-center ">
                    <img
                        src={heroImg}
                        alt="App Preview"
                        className="h-[400px] w-[600px] mb-[-96px]"
                    />


                </div>
            </div>

            {/* STATS SECTION */}
            <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen bg-gradient-to-r from-purple-600 to-purple-500 text-white">
                <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

                    <div>
                        <p className="text-sm opacity-80">Total Downloads</p>
                        <h3 className="text-4xl font-bold mt-2">29.6M</h3>
                        <p className="text-xs mt-1 opacity-70">
                            21% More Than Last Month
                        </p>
                    </div>

                    <div>
                        <p className="text-sm opacity-80">Total Reviews</p>
                        <h3 className="text-4xl font-bold mt-2">906K</h3>
                        <p className="text-xs mt-1 opacity-70">
                            45% More Than Last Month
                        </p>
                    </div>

                    <div>
                        <p className="text-sm opacity-80">Active Apps</p>
                        <h3 className="text-4xl font-bold mt-2">132+</h3>
                        <p className="text-xs mt-1 opacity-70">
                            31 More Will Launch
                        </p>
                    </div>

                </div>
            </div>

        </section>
    );
};


export default Banner;