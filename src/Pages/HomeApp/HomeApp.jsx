import React, { Suspense } from 'react';
import { Link } from 'react-router'; // 1. Import Link
import App from '../App/App';

const HomeApp = ({ data }) => {
    return (
        <div>
            <div className="max-w-7xl mx-auto">
                {/* ... Header and Grid code stays the same ... */}

                <Suspense fallback={<div>Loading...</div>}>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center mb-20 px-6'>
                        {
                            data.slice(0, 6).map((singleApp) => (
                                <App key={singleApp.id} singleApp={singleApp} />
                            ))
                        }
                    </div>
                </Suspense>

                {/* 2. Wrap your button with the Link component */}
                <div className="flex justify-center mb-20">
                    <Link to="/apps"> 
                        <button className="btn btn-active btn-primary px-10">
                            Show All
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default HomeApp;