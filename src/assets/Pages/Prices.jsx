import React, { useState, useEffect } from 'react';
import Footer from '../../Components/Footer';
import Packages from '../../Components/Packages';
import Pricing from '../../Components/Pricing';
import axios from 'axios';

const Prices = () => {
  const [pricingData, setPricingData] = useState({
    standardLessons: [],
    testPackages: [],
    packageBundles: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPrice = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await axios.get('https://booking.wheelmasterdriving.com.au/api/ourprice');
        const data = response.data;

        let apiData = [];
        if (Array.isArray(data)) {
          apiData = data;
        } else if (data && data.data && Array.isArray(data.data)) {
          apiData = data.data;
        } else if (data && typeof data === 'object') {
          const arrayKeys = Object.keys(data).filter(key => Array.isArray(data[key]));
          if (arrayKeys.length > 0) {
            apiData = data[arrayKeys[0]];
          } else {
            apiData = Object.values(data);
          }
        } else {
          setError('Unexpected data format received from server');
          return;
        }

        if (!Array.isArray(apiData)) {
          setError('Invalid data format received from server');
          return;
        }

        const transformData = (apiDataArray) => {
          const categorized = {
            standardLessons: [],
            testPackages: [],
            packageBundles: []
          };
          
          apiDataArray.forEach(item => {
            if (!item || typeof item !== 'object') return;
            
            const features = item.features || '';
            const price = formatPrice(item.price);
            
            const transformedItem = {
              title: item.description || item.duration || 'Package',
              price: price,
              description: item.description || '',
              duration: item.duration || '',
              features: features,
              popular: item.discount !== null && item.discount !== undefined && item.discount > 0,
              savings: item.discount ? `Save $${item.discount}` : null,
              highlight: determineHighlight(item.category, item.duration),
              special: item.category?.toLowerCase() === "package bundles",
              originalData: item
            };
            
            const category = (item.category?.toLowerCase() || '').trim();
            
            switch(category) {
              case "standard lessons":
              case "standard lesson":
                categorized.standardLessons.push(transformedItem);
                break;
              case "test packages":
              case "test package":
                categorized.testPackages.push(transformedItem);
                break;
              case "package bundles":
              case "package bundle":
                categorized.packageBundles.push(transformedItem);
                break;
              default:
                categorized.standardLessons.push(transformedItem);
            }
          });
          return categorized;
        };
        
        const formatPrice = (priceString) => {
          if (!priceString && priceString !== 0) return '$0.00';
          if (typeof priceString === 'string' && priceString.includes('$')) {
            return priceString;
          }
          const priceNum = parseFloat(priceString);
          return isNaN(priceNum) ? '$0.00' : `$${priceNum.toFixed(2)}`;
        };
        
        const determineHighlight = (category, duration) => {
          if (!category || !duration) return null;
          const catLower = category.toLowerCase();
          const durLower = duration.toLowerCase();
          if (catLower.includes("test")) {
            if (durLower.includes("assessment")) return "assessment";
            if (durLower.includes("comprehensive")) return "comprehensive";
          }
          return null;
        };
        
        const transformedData = transformData(apiData);
        setPricingData(transformedData);
      } catch (error) {
        console.error("Fetching error", error);
        setError(`Error fetching data: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };
    
    fetchPrice();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 dark:border-blue-400 mx-auto mb-4"></div>
          {/* Softer text in dark mode */}
          <p className="text-gray-600 dark:text-gray-300">Loading pricing data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-4 rounded-lg 
          bg-white dark:bg-gray-800 
          text-red-600 dark:text-red-400 
          border border-red-200 dark:border-red-900/30">
          <h3 className="text-xl font-semibold mb-2 text-red-700 dark:text-red-300">Error Loading Data</h3>
          <p className="mb-4 text-red-600 dark:text-red-200">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 
              text-white font-medium rounded transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Banner — already well-optimized for dark mode */}
      <section className="relative overflow-hidden h-[60vh]">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/images/bg.webp"
            alt="Banner background"
            className="w-full h-full object-cover object-center"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950/90 via-gray-900/70 to-gray-800/30" />
        </div>
        <div className="relative container mx-auto h-full flex justify-center items-center px-4">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Prices</h1>
            <p className="text-lg opacity-90">Choose the perfect package for your driving journey</p>
          </div>
        </div>
      </section>

      {/* Main Content — ensure consistent dark background */}
      <div className="bg-white dark:bg-gray-900">
        <Pricing 
          standardLessons={pricingData.standardLessons}
          testPackages={pricingData.testPackages}
        />
        <Packages packages={pricingData.packageBundles} />
        <Footer />
      </div>
    </>
  );
};

export default Prices;