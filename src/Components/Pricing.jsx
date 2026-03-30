import React from "react";
import { Check } from "lucide-react";
import parse from "html-react-parser";
import { Link } from "react-router-dom";

const Pricing = ({ standardLessons = [], testPackages = [] }) => {
  const specialtyLessons = [
    {
      title: "Night Driving",
      duration: "1 Hour",
      price: 75,
      description:
        "Master driving in low-light conditions with expert guidance",
      icon: "🌙",
    },
    {
      title: "Freeway Driving",
      duration: "1 Hour",
      price: 85,
      description: "Build confidence on highways and freeways safely",
      icon: "🛣️",
    },
  ];

  const is90MinutesDuration = (duration) => {
    if (!duration) return false;
    const durationLower = duration.toLowerCase();
    return (
      durationLower.includes("90") ||
      durationLower.includes("90min") ||
      durationLower.includes("90 min") ||
      durationLower.includes("90 minutes") ||
      durationLower.includes("1.5 hour") ||
      durationLower.includes("1.5h") ||
      durationLower === "90" ||
      duration === "90 Minutes"
    );
  };

  const getHighlightColor = (highlight) => {
    return "from-blue-500 to-blue-600";
  };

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
          .split(/\n+|\.\s+/)
          .map((item) => item.trim())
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

  const PricingCard = ({ item, isTestPackage = false }) => {
    const price = item.price || "$0.00";
    const title = item.title || "";
    const description = item.description || "";
    const features = parseFeatures(item.features || "");
    const popular = item.popular || is90MinutesDuration(item.duration || "");
    const highlight = item.highlight;
    const duration = item.duration || "";

    return (
      <div
        className={`relative rounded-xl shadow-md overflow-hidden border transition-all duration-300 hover:shadow-lg
          ${popular ? "border-blue-500 ring-2 ring-blue-500" : "border-gray-200 dark:border-gray-700"}
          bg-white dark:bg-gray-800`}>
        {popular && (
          <div className="absolute top-0 left-0 right-0 bg-blue-500 text-white text-center py-1 text-sm font-semibold">
            Most Popular
          </div>
        )}

        <div className="p-6 pt-8">
          <div className="text-center mb-6">
            {duration && (
              <p className="text-xl font-bold text-gray-900 dark:text-white mb-2">{duration}</p>
            )}
            {description && <p className="text-gray-600 dark:text-gray-300 mb-4">{description}</p>}
            <div className="mb-4">
              <span className="text-3xl font-bold text-gray-900 dark:text-white">{price}</span>
              {!isTestPackage && duration && (
                <span className="text-gray-500 dark:text-gray-400 text-sm ml-1">/lesson</span>
              )}
            </div>
          </div>

          {features.length > 0 && (
            <div className="space-y-3 mb-6">
              {features.flatMap((feature, featureIndex) => {
                const cleanedFeature = cleanHTML(feature);
                if (!cleanedFeature) return [];

                const parser = new DOMParser();
                const doc = parser.parseFromString(cleanedFeature, "text/html");

                const items = [];
                doc.querySelectorAll("li, p").forEach((element) => {
                  if (element.textContent.trim()) {
                    items.push(element.innerHTML);
                  }
                });

                if (items.length === 0 && cleanedFeature.trim()) {
                  items.push(cleanedFeature);
                }

                return items.map((item, itemIndex) => (
                  <div
                    key={`${featureIndex}-${itemIndex}`}
                    className="flex items-start">
                    <div
                      className={`flex-shrink-0 bg-gradient-to-r ${
                        highlight
                          ? getHighlightColor(highlight)
                          : "from-blue-500 to-blue-600"
                      } rounded-full p-1 mr-3 mt-0.5`}>
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">{parse(item)}</span>
                  </div>
                ));
              })}
            </div>
          )}

          <div className="flex justify-center mt-2">
            <Link
              to="/book-now"
              className="w-full max-w-xs py-3 rounded-lg font-bold text-white bg-blue-600 hover:bg-blue-700 transition duration-300 transform hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-center">
              Book Now
            </Link>
          </div>
        </div>
      </div>
    );
  };

  const SpecialtyCard = ({ title, duration, price, description, icon }) => (
    <div className="rounded-lg shadow-sm border transition-all duration-300 p-6
      bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:shadow-md">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
        <div className="col-span-1 flex justify-center sm:justify-center">
          <div className="bg-blue-50 dark:bg-blue-900/30 p-6 rounded-lg">
            <span className="text-4xl">{icon}</span>
          </div>
        </div>

        <div className="col-span-2 text-center sm:text-left sm:ps-8">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{duration}</p>
          <p className="text-gray-600 dark:text-gray-300 text-sm">{description}</p>
        </div>

        <div className="sm:text-center col-span-1">
          <div className="mb-6">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">${price}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">/lesson</div>
          </div>
          <Link
            to="/book-now"
            className="w-full max-w-xs py-3 px-4 rounded-lg font-bold text-white bg-blue-600 hover:bg-blue-700 transition duration-300 transform hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-center">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Driving Lesson Packages
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Choose the perfect lesson package tailored to your learning goals and schedule
          </p>
        </div>

        {standardLessons.length > 0 && (
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-center mb-8 text-gray-800 dark:text-white">
              Standard Driving Lessons
            </h3>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 sm:grid-cols-1">
              {standardLessons.map((lesson, index) => (
                <PricingCard
                  key={`standard-${index}`}
                  item={lesson}
                  isTestPackage={false}
                />
              ))}
            </div>
          </div>
        )}

        {testPackages.length > 0 && (
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-center mb-8 text-gray-800 dark:text-white">
              Test Preparation Packages
            </h3>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 sm:grid-cols-1">
              {testPackages.map((pkg, index) => (
                <PricingCard
                  key={`test-${index}`}
                  item={pkg}
                  isTestPackage={true}
                />
              ))}
            </div>
          </div>
        )}

        <div className="mb-16 bg-gray-100 dark:bg-gray-800/50 py-12 px-4">
          <h3 className="text-2xl font-semibold text-center pb-8 text-gray-800 dark:text-white">
            Specialty Lessons
          </h3>
          <div className="max-w-4xl mx-auto space-y-6">
            {specialtyLessons.map((lesson, index) => (
              <SpecialtyCard key={`specialty-${index}`} {...lesson} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;