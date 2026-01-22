import { createBrowserRouter, Outlet } from "react-router-dom";
import Layout from "@/components/Layout";
import Index from "@/pages/Index";
import WhyStudy from "@/pages/WhyStudy";
import Universities from "@/pages/Universities";
import Programs from "@/pages/Programs";
import Fees from "@/pages/Fees";
import Admission from "@/pages/Admission";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";

// Wrapper to allow Layout to use Outlet
const LayoutWrapper = () => (
    <Layout>
        <Outlet />
    </Layout>
);

export const router = createBrowserRouter([
    {
        path: "/",
        element: <LayoutWrapper />,
        children: [
            {
                index: true,
                element: <Index />,
            },
            {
                path: "why-study",
                element: <WhyStudy />,
            },
            {
                path: "universities",
                element: <Universities />,
            },
            {
                path: "programs",
                element: <Programs />,
            },
            {
                path: "fees",
                element: <Fees />,
            },
            {
                path: "admission",
                element: <Admission />,
            },
            {
                path: "contact",
                element: <Contact />,
            },
            {
                path: "*",
                element: <NotFound />,
            },
        ],
    },
]);
