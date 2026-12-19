import { createRootRoute, Link, Outlet } from "@tanstack/react-router";

const RootLayout = () => {
  return (
    <>
      <div className="font-anek  mx-auto space-x-6 w-7/12 items-center flex flex-row">
        <img src="hbey.jpg" alt="character" className="w-8 h-8 rounded-full my-2 object-cover" />
        <Link
          to="/"
          className="text-lg [&.active]:underline underline-offset-4 decoration-[#F7A41D] decoration-2 hover:underline z-30"
        >
          Home
        </Link>
        <Link
          to="/blog"
          className="text-lg [&.active]:underline underline-offset-4 hover:underline decoration-[#F7A41D] decoration-2 "
        >
          Blog
        </Link>
        <Link
          to="/library"
          className="text-lg [&.active]:underline underline-offset-4 hover:underline decoration-[#F7A41D] decoration-2 "
        >
          Library
        </Link>
      </div>
      <Outlet />
    </>
  );
};

const NotFoundPage = () => {
  return (
    <div className="flex bg-background min-h-[60vh] flex-col items-center justify-center">
      <h1 className="font-grotesk text-8xl font-bold">404</h1>
      <p className="mt-4 font-anek text-gray-500">This page could not be found.</p>
    </div>
  );
};

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFoundPage,
});
