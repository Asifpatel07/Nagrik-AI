import { Link } from "react-router-dom";
import {
  Home,
  MessageCircle,
  ArrowLeft,
  SearchX,
} from "lucide-react";

import Button from "../components/common/Button";
import Card from "../components/common/Card";

const links = [
  {
    title: "Home",
    path: "/",
  },
  {
    title: "Services",
    path: "/services",
  },
  {
    title: "About",
    path: "/about",
  },
  {
    title: "Contact",
    path: "/contact",
  },
  {
    title: "Help Center",
    path: "/help-center",
  },
];

const NotFound = () => {
  return (
    <div className="bg-slate-50">

      <div className="max-w-5xl mx-auto px-6 py-20">

        <Card className="p-12 text-center">

          <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-red-100">

            <SearchX
              size={46}
              className="text-red-600"
            />

          </div>

          <p className="text-7xl font-extrabold text-slate-900">

            404

          </p>

          <h1 className="mt-6 text-4xl font-bold">

            Page Not Found

          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-slate-600 leading-8">

            The page you're trying to access doesn't exist,
            may have been moved, or the URL may be incorrect.

          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <Link to="/">

              <Button>

                <Home size={18} />

                Go Home

              </Button>

            </Link>

            <Link to="/chat">

              <Button variant="secondary">

                <MessageCircle size={18} />

                Ask AI

              </Button>

            </Link>

          </div>

        </Card>

        <Card className="mt-10 p-8">

          <h2 className="text-xl font-bold mb-6">

            Popular Pages

          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {links.map((item) => (

              <Link
                key={item.path}
                to={item.path}
                className="flex items-center justify-between rounded-xl border border-slate-200 p-4 hover:border-[#1E3A8A] hover:bg-slate-50 transition"
              >

                <span className="font-medium">

                  {item.title}

                </span>

                <ArrowLeft
                  size={18}
                  className="rotate-180"
                />

              </Link>

            ))}

          </div>

        </Card>

      </div>

    </div>
  );
};

export default NotFound;