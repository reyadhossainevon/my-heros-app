import React from 'react';

import { createBrowserRouter } from "react-router";
import Roots from '../Pages/Root/Root';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import Home from '../Pages/Home/Home';
import Apps from '../Pages/Apps/Apps';
import AppDetail from '../Pages/AppDetail/AppDetail';
import Installation from '../Pages/Installation/Installation';


export const router = createBrowserRouter([
    {
        path: "/",
        element: Roots(),
        errorElement: <ErrorPage></ErrorPage>,


        children: [
            {
                index: true,
                loader: () => fetch('appsData.json'),
                path: '/',
                Component: Home,
            },
            {
                path: '/apps',
                loader: () => fetch('appsData.json'),
                Component: Apps,
            },
            {
                path: '/app/:id',
                loader: () => fetch('appsData.json'),
                Component: AppDetail,
            },
            {
                path: '/installation',
                element: Installation(),
            }
        ]
    },
]);

