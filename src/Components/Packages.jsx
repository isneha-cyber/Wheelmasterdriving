import React from "react";
import parse from "html-react-parser";
import { Link } from "react-router-dom";

const parseFeatures = (features) => {
  if (Array.isArray(features)) return features;
  if (typeof features === "string") {
    try {
      if (
        features.includes("<p>") ||
        features.includes("<ul>") ||
        features.includes("<li>") ||
        features.includes("<br>")
      ) {
        return [features];
      }
      return features
        .split(/\n+|\.\s+|•\s+/)
        .map((item) => item.trim().replace(/^[-*]\s*/, ""))
        .filter((item) => item.length > 0);
    } catch (error) {
      console.error("Error parsing features:", error);
      return [features];
    }
  }
  return [];
};

const cleanHTML = (htmlString) => {
  if (!htmlString || typeof htmlString !== "string") return "";
  return htmlString
    .replace(/<p><br><\/p>/g, "")
    .replace(/<p><\/p>/g, "")
    .replace(/<p>\s*<\/p>/g, "")
    .trim();
};

const renderFeatures = (features) => {
  const parsedFeatures = parseFeatures(features);

  return parsedFeatures.flatMap((feature, featureIndex) => {
    const cleanedFeature = cleanHTML(feature);
    if (!cleanedFeature) return [];

    if (cleanedFeature.includes("<li>")) {
      try {
        const parser = new DOMParser();
        const doc = parser.parseFromString(cleanedFeature, "text/html");
        const listItems = doc.querySelectorAll("li");

        return Array.from(listItems).map((li, liIndex) => (
          <li key={`${featureIndex}-${liIndex}`} className="flex items-start">
            <svg
              className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="ml-3 text-gray-700 dark:text-gray-300">
              {parse(li.innerHTML.trim())}
            </span>
          </li>
        ));
      } catch (error) {
        console.error("Error parsing HTML list:", error);
      }
    }

    const hasHTML = /<[^>]*>/g.test(cleanedFeature);

    return (
      <li key={featureIndex} className="flex items-start">
        <svg
          className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M5 13l4 4L19 7"
          />
        </svg>
        <span className="ml-3 text-gray-700 dark:text-gray-300">
          {hasHTML ? parse(cleanedFeature) : cleanedFeature}
        </span>
      </li>
    );
  });
};

const Packages = ({ packages = [] }) => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Package Bundles
        </h1>
        <div className="text-center mb-16">
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Choose the perfect package bundle for your learning journey
          </p>
        </div>

        {packages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-12">
            {packages.map((pkg, index) => {
              const isLogBookPackage = pkg.title === "Log Book Package";
              const isPopularPackage = pkg.title === "10 x 1-Hour Lessons";

              return (
                <div
                  key={`${pkg.title}-${index}`}
                  className={`relative rounded-xl shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md
                    ${isPopularPackage ? "ring-2 ring-blue-500 transform hover:scale-[1.02]" : ""}
                    ${isLogBookPackage ? "border border-blue-200 dark:border-blue-300" : ""}
                    bg-white dark:bg-gray-800`}>
                  
                  {/* Popular Ribbon */}
                  {isPopularPackage && (
                    <div className="absolute transform rotate-45 bg-blue-600 text-center text-white font-semibold py-1 right-[-35px] top-[32px] w-[170px]">
                      POPULAR
                    </div>
                  )}

                  {/* Special Ribbon */}
                  {isLogBookPackage && (
                    <div className="absolute transform rotate-45 bg-blue-600 text-center text-white font-semibold py-1 right-[-37px] top-[12px] sm:right-[-35px] sm:top-[32px] w-[170px]">
                      SPECIAL
                    </div>
                  )}

                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                      {pkg.title || "Package Bundle"}
                    </h3>

                    <div className="mb-6">
                      {isLogBookPackage ? (
                        <span className="text-3xl font-extrabold text-gray-900 dark:text-white">
                          Included
                        </span>
                      ) : (
                        <span className="text-3xl font-extrabold text-gray-900 dark:text-white">
                          {pkg.price || "Contact for price"}
                        </span>
                      )}
                      {pkg.savings && (
                        <span className="ml-3 inline-block px-2 py-1 text-sm font-medium bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-200 rounded-full">
                          {pkg.savings}
                        </span>
                      )}
                    </div>

                    <div className="border-t border-gray-200 dark:border-gray-700 my-6"></div>

                    {pkg.features && parseFeatures(pkg.features).length > 0 && (
                      <ul className="space-y-3 mb-8">
                        {renderFeatures(pkg.features)}
                      </ul>
                    )}

                    <Link
                      to="/book-now"
                      onClick={handleScrollToTop}
                      className={`w-full inline-block text-center py-3 px-6 font-semibold rounded-lg transition duration-200 shadow-sm hover:shadow-md
                        ${
                          isLogBookPackage
                            ? "bg-blue-500 hover:bg-blue-600"
                            : "bg-blue-600 hover:bg-blue-700"
                        } text-white`}>
                      {isLogBookPackage ? "Learn More" : "Book Now"}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">
              No package bundles available at the moment.
            </p>
          </div>
        )}

        <div className="mt-16 text-center text-gray-600 dark:text-gray-300">
          <p>
            Not sure which package is right for you?{" "}
            <Link to="/contact" className="text-blue-600 hover:underline dark:text-blue-400">
              Contact us
            </Link>{" "}
            for a free consultation.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Packages;