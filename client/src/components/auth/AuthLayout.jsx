import AuthBanner from "./AuthBanner";

const AuthLayout = ({
  title,
  subtitle,
  children,
}) => {
  return (
    <div className="min-h-screen bg-slate-50">

      <div className="grid lg:grid-cols-2 min-h-screen">

        {/* Left Side */}

        <div className="hidden lg:block">

          <AuthBanner />

        </div>

        {/* Right Side */}

        <div className="flex items-center justify-center px-6 py-10">

          <div className="w-full max-w-md">

            <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">

              <h1 className="text-3xl font-bold text-slate-900">

                {title}

              </h1>

              <p className="text-slate-500 mt-2">

                {subtitle}

              </p>

              <div className="mt-8">

                {children}

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default AuthLayout;