import React from 'react';
import downloadIcon from '../../assets/icon-downloads.png';
import star from '../../assets/icon-ratings.png';
import { Link } from 'react-router';

const App = ({ singleApp }) => {
    console.log(singleApp);
    const { image, title, downloads, ratingAvg } = singleApp;
    return (
        <div>
             <Link to={`/app/${singleApp.id}`}>
             <div className='border border-gray-100 rounded-2xl w-[280px] p-5 flex flex-col items-center shadow-lg bg-white hover:shadow-2xl transition-all duration-300'>


                <div className='w-full h-40 flex items-center justify-center'>
                    <img
                        className='h-full w-full object-contain rounded-2xl p-1 shadow-sm bg-gray-50'
                        src={image}
                        alt={`${title} logo`}
                    />
                </div>


                <h1 className="mt-5 text-xl font-bold text-[#001f3f] text-center px-2 line-clamp-1">
                    {title}
                </h1>


                <div className='flex justify-between w-full items-center px-1 mt-6'>

                    <div className='flex gap-1.5 items-center justify-center border border-green-100 bg-green-50 px-3 py-1.5 rounded-lg shadow-sm'>
                        <img className='h-4 w-4' src={downloadIcon} alt="downloads" />
                        <span className='text-green-600 font-bold text-xs uppercase'>
                            {downloads}
                        </span>
                    </div>


                    <div className='flex gap-1.5 items-center justify-center border border-yellow-100 bg-yellow-50 px-3 py-1.5 rounded-lg shadow-sm'>
                        <img className='h-4 w-4' src={star} alt="rating" />
                        <span className='text-gray-700 font-bold text-xs'>
                            {ratingAvg}
                        </span>
                    </div>
                </div>
            </div>
             </Link>

        </div>
    );
};

export default App;