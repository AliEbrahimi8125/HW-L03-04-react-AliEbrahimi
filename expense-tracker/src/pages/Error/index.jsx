import { Link, useRouteError } from "react-router-dom";

const Error = () => {
  const error = useRouteError();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white gap-4">
      <h1 className="text-4xl font-bold">Error {error?.status || ""}</h1>
      <p>{error?.statusText || "Something went wrong."}</p>
      <Link
        to="/"
        className="bg-indigo-600 px-6 py-2 rounded hover:bg-indigo-700"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default Error;
