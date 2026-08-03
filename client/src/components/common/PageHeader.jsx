import { ChevronRight } from "lucide-react";
// import { cn } from "../../utils/cn";
import clsx from "clsx";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
const PageHeader = ({
  title,
  subtitle,
  breadcrumb = [],
  actions,
  className,
  backTo,
  backLabel = "Back",
}) => {
  const navigate = useNavigate();
  return (
    <div
      className={clsx(
        "border-b border-slate-200 bg-white",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-6 py-8">
        
        {/* Breadcrumb */}

        {breadcrumb.length > 0 && (
          <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-slate-500">

            {breadcrumb.map((item, index) => (
              <div
                key={item.label}
                className="flex items-center gap-2"
              >
                {index !== 0 && (
                  <ChevronRight size={15} />
                )}

                {item.href ? (
                    <Link
                        to={item.href}
                        className="transition-colors hover:text-[#1E3A8A]"
                    >
                        {item.label}
                    </Link>
                ) : (
                  <span className="font-medium text-slate-800">
                    {item.label}
                  </span>
                )}
              </div>
            ))}

          </div>
        )}

        {/* Header */}

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          {backTo && (
            <button
              onClick={() => navigate(backTo)}
              className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#1E3A8A] transition"
            >
              <ArrowLeft size={18} />
              {backLabel}
            </button>
          )}
          <div>

            <h1 className="text-4xl font-bold tracking-tight text-slate-900">

              {title}

            </h1>

            {subtitle && (
              <p className="mt-3 max-w-3xl text-slate-600 leading-7">

                {subtitle}

              </p>
            )}

          </div>

          {actions && (

            <div className="flex items-center gap-3">

              {actions}

            </div>

          )}

        </div>

      </div>
    </div>
  );
};

export default PageHeader;