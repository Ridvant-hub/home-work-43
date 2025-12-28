import { createBrowserRouter, Outlet } from "react-router";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import NotFound from "./components/NotFound";
import Team from "./components/Team";
import History from "./components/History";

export const pages = [
  {
    path: "/",
    name: "Home",
    element: <Home />,
  },
  {
    path: "/about",
    name: "About",
    element: <About />,
  },
  {
    path: "/contact",
    name: "Contact",
    element: <Contact />,
  },
];
const Layout = () => (
  <>
    <Navbar />
    <Outlet />
  </>
);

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      ...pages
        .filter(page => page.path !== "/about")
        .map(page => ({
          path: page.path,
          element: page.element,
        })),
      {
        path: "/about",
        element: <About />,
        children: [
          {
            path: "team",
            element: <Team />,
          },
          {
            path: "history",
            element: <History />,
          },
        ],
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

export default router;