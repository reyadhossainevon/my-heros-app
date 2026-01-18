import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import downloadIcon from '../../assets/icon-downloads.png';
import starIcon from '../../assets/icon-ratings.png';
import toast from 'react-hot-toast';


const AppDetail = () => {
    const data = useLoaderData();
    const { id } = useParams();
    
    // Find app by ID
    const app = data.find(item => item.id === parseInt(id));

    if (!app) return <div className="text-center py-20 text-3xl font-bold text-red-500">OPPS!! APP NOT FOUND</div>;

    const { title, image, developer, downloads, ratingAvg, totalReviews, description, } = app;

    // Mock data for the ratings graph bars (Percentages)
    const ratingsData = [
        { stars: 5, width: '85%' },
        { stars: 4, width: '65%' },
        { stars: 3, width: '25%' },
        { stars: 2, width: '15%' },
        { stars: 1, width: '5%' },
    ];
    const handleInstall = () => {
    // Get previous installed apps
    const installedApps = JSON.parse(localStorage.getItem('installedApps')) || [];

    // Check if already installed
    const isInstalled = installedApps.find(item => item.id === app.id);

    if (isInstalled) {
        toast.error('App already installed!');
        return;
    }

    // Save app to localStorage
    installedApps.push(app);
    localStorage.setItem('installedApps', JSON.stringify(installedApps));

    // Show success toast
    toast.success('App installed successfully!');
};


    return (
        <div className="max-w-6xl mx-auto px-6 py-12">
            {/* Main Header Section */}
            <div className="flex flex-col md:flex-row items-center md:items-start gap-10 border-b border-gray-100 pb-12">
                <div className="w-64 h-64 bg-white shadow-xl rounded-[40px] p-6 flex items-center justify-center border border-gray-50">
                    <img src={image} alt={title} className="w-full h-full object-contain" />
                </div>

                <div className="flex-1 text-center md:text-left">
                    <h1 className="text-4xl font-bold text-[#0b1a33] mb-2">{title}</h1>
                    <p className="text-[#6366f1] font-medium mb-8 text-lg">Developed by {developer || "productive.io"}</p>
                    
                    <div className="flex flex-wrap justify-center md:justify-start gap-12 mb-10">
                        <div className="flex flex-col items-center">
                            <img src={downloadIcon} alt="dw" className="w-6 h-6 mb-2 opacity-70" />
                            <p className="text-gray-400 text-sm uppercase tracking-wider">Downloads</p>
                            <p className="text-3xl font-bold text-[#0b1a33]">{downloads}</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <img src={starIcon} alt="st" className="w-6 h-6 mb-2 opacity-70" />
                            <p className="text-gray-400 text-sm uppercase tracking-wider">Average Ratings</p>
                            <p className="text-3xl font-bold text-[#0b1a33]">{ratingAvg}</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-6 h-6 mb-2 text-purple-500">💬</div>
                            <p className="text-gray-400 text-sm uppercase tracking-wider">Total Reviews</p>
                            <p className="text-3xl font-bold text-[#0b1a33]">{totalReviews}</p>
                        </div>
                    </div>

                    <div>
            {/* Your App Detail UI code */}
            <button onClick={handleInstall} className="btn bg-[#00d084] text-white">
                Install Now
            </button>
        </div>
                </div>
            </div>

            {/* Ratings Bar Graph Section */}
            <div className="mt-16">
                <h2 className="text-2xl font-bold text-[#0b1a33] mb-8">Ratings</h2>
                <div className="space-y-4 max-w-4xl">
                    {ratingsData.map((item) => (
                        <div key={item.stars} className="flex items-center gap-6">
                            <span className="text-gray-500 w-12 text-sm whitespace-nowrap">{item.stars} star</span>
                            <div className="flex-1 bg-gray-100 h-4 rounded-full overflow-hidden">
                                <div 
                                    className="bg-[#ff8a00] h-full rounded-full transition-all duration-1000" 
                                    style={{ width: item.width }}
                                ></div>
                            </div>
                            <span className="text-gray-400 text-sm w-12 text-right">{item.width}</span>
                        </div>
                    ))}
                    <div className="flex justify-between mt-2 px-16 text-gray-300 text-xs font-mono">
                        <span>0</span>
                        <span>3000</span>
                        <span>6000</span>
                        <span>9000</span>
                        <span>12000</span>
                    </div>
                </div>
            </div>

            {/* Description Section */}
            <div className="mt-20 border-t border-gray-100 pt-10">
                <h2 className="text-2xl font-bold text-[#0b1a33] mb-6">Description</h2>
                <div className="text-gray-500 leading-relaxed space-y-6 text-lg max-w-5xl">
                    <p>{description}</p>
                </div>
            </div>
        </div>
    );
};

export default AppDetail;