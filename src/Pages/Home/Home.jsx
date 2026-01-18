import React from 'react';
import Banner from '../../Components/Banner/Banner';
import { useLoaderData } from 'react-router';
import HomeApp from '../HomeApp/HomeApp';





const Home = () => {
    const data = useLoaderData();
    console.log(data);
    
    return (
        <div>
            <Banner></Banner>
            <HomeApp data={data}></HomeApp>
           
            
            
            
        </div>
    );
};

export default Home;