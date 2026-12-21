import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const PageHeader = ({
  title,
  description,
  breadcrumb = "Home",
}) => {
  return (
    <section className="bg-[#DCEBFA] py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 mb-3">
          <Link
            to="/"
            className="hover:text-[#003B70] transition-colors"
          >
            {breadcrumb}
          </Link>

          <ChevronRight size={14} />

          <span className="text-[#003B70] font-medium">
            {title}
          </span>
        </div>

        {/* Heading */}
        <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#003B70] leading-tight">
          {title}
        </h1>

        {description && (
          <p className="text-gray-600 mt-3 max-w-2xl text-sm sm:text-base leading-7">
            {description}
          </p>
        )}

      </div>
    </section>
  );
};

export default PageHeader;