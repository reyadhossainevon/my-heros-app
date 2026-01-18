import React from 'react';
import { useLoaderData } from 'react-router';
import App from '../App/App'; // This is your individual card component

const Apps = () => {
    // 1. Grab the data from the loader
    const data = useLoaderData();

    return (
        <div className="max-w-7xl mx-auto px-4 mb-20">
            {/* Header Section */}
            <div className='text-center mt-14'>
                <h1 className='text-4xl font-bold text-[#001f3f]'>Our All Applications</h1>
                <h2 className='mt-7 text-gray-500'>Explore All Apps on the Market developed by us. We code for Millions</h2>
            </div>

            {/* Stats and Search Bar */}
            <div className='flex flex-col md:flex-row justify-between items-center mt-9 gap-4'>
                {/* 2. Dynamic count based on the data array length */}
                <h1 className='text-xl font-semibold'>({data?.length || 0}) Apps Found</h1>
                
                <label className="input input-bordered flex items-center gap-2">
                    <input type="search" placeholder="Search" className="grow" />
                    <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                        </g>
                    </svg>
                </label>
            </div>

            {/* 3. The App Grid */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center mt-12'>
                {
                    data && data.map((singleApp) => (
                        <App key={singleApp.id} singleApp={singleApp} />
                    ))
                }
            </div>
        </div>
    );
};

export default Apps;