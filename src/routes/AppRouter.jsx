// src/router/index.jsx

import React, { lazy, Suspense } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";

import MainLayout from "../layout/MainLayout";
import Loader from "../components/common/Loader";
import NotFound from "../components/NotFound";


// Lazy Loading Pages
const Home = lazy(() => import("../pages/home"));
// const About = lazy(() => import("../pages/About"));
// const Services = lazy(() => import("../pages/Services"));
// const Gallery = lazy(() => import("../pages/Gallery"));
// const Pricing = lazy(() => import("../pages/Pricing"));
// const Contact = lazy(() => import("../pages/Contact"));
// const NotFound = lazy(() => import("../pages/NotFound"));

// Route Wrapper
const Loadable = (Component) => {
  return (
    <Suspense fallback={<Loader />}>
      <Component />
    </Suspense>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,

    children: [
      {
        index: true,
        element: Loadable(Home),
      },

      {
        path: "home",
        element: <Navigate to="/" replace />,
      },

    //   {
    //     path: "about",
    //     element: Loadable(About),
    //   },

    //   {
    //     path: "services",
    //     element: Loadable(Services),
    //   },

    //   {
    //     path: "gallery",
    //     element: Loadable(Gallery),
    //   },

    //   {
    //     path: "pricing",
    //     element: Loadable(Pricing),
    //   },

    //   {
    //     path: "contact",
    //     element: Loadable(Contact),
    //   },
    ],
  },

  // 404 Page
  {
    path: "*",
    element: Loadable(NotFound),
  },
]);

const AppRouter = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;
