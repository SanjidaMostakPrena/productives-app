import React from 'react';
import { Link } from 'react-router-dom';
import Banner1 from '../Components/Banner1/Banner1';
import useAllApps from '../hooks/useAllApps';
import AppCard from '../Components/AppCard';

const Allapp = () => {

    const { appCards } = useAllApps();



    return (
    

         <div className="">
            <Banner1 />

            <div className=" flex justify-between py-5 item-center  ">
                <p className='text-2xl font-semibold'>(132) Apps Found</p>
                <button
                    className="btn btn-outline">
                    Search
                </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-4 py-9">
                {appCards.map(app => (
                    <AppCard key={app.id} app={app} />
                ))}
            </div>
        </div>
    );
    
};

export default Allapp;
