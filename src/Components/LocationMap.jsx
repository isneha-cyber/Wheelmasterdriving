import React, { useState } from 'react';

const locations = [
  {
    name: 'Mandurah',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d215050.74023433073!2d115.55951058397412!3d-32.62835419046138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a327ec8052c132f%3A0xca7f03b36747d813!2sMandurah%20WA%2C%20Australia!5e0!3m2!1sen!2snp!4v1748760494220!5m2!1sen!2snp'
  },
  {
    name: 'Meadow Springs',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26921.675429303927!2d115.7145059535936!3d-32.4938311968189!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a327e82e64bc8b5%3A0x504f0b535df4ae0!2sMeadow%20Springs%20WA%206210%2C%20Australia!5e0!3m2!1sen!2snp!4v1748761485988!5m2!1sen!2snp'
  },
  {
    name: 'Silver Sands',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13458.65060796298!2d115.72520730375724!3d-32.50844453479908!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a327e94e5076d77%3A0x504f0b535df50e0!2sSilver%20Sands%20WA%206210%2C%20Australia!5e0!3m2!1sen!2snp!4v1748761517217!5m2!1sen!2snp'
  },
  {
    name: 'Lakelands',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26928.393499868802!2d115.75237218011303!3d-32.47137611630938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a327dc5848c5419%3A0x504f0b535df4940!2sLakelands%20WA%206180%2C%20Australia!5e0!3m2!1sen!2snp!4v1748761550265!5m2!1sen!2snp'
  },
  {
    name: 'Dudley Park',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26902.70783407127!2d115.70836638038512!3d-32.557155748504904!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a327940aa67b9f9%3A0x504f0b535df4340!2sDudley%20Park%20WA%206210%2C%20Australia!5e0!3m2!1sen!2snp!4v1748761582032!5m2!1sen!2snp'
  },
  {
    name: 'Ravenswood',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d53792.01194580256!2d115.82526855203649!3d-32.57950415227066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a326e4d69bfdaf5%3A0x504f0b535df4f90!2sRavenswood%20WA%206208%2C%20Australia!5e0!3m2!1sen!2snp!4v1748761608495!5m2!1sen!2snp'
  },
  {
    name: 'Wannanup',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13444.511681842718!2d115.63928735383186!3d-32.60277425316804!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a2d879be646747b%3A0x504f0b535df5360!2sWannanup%20WA%206210%2C%20Australia!5e0!3m2!1sen!2snp!4v1748761655266!5m2!1sen!2snp'
  },
  {
    name: 'Falcon',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d53788.71130129438!2d115.59018233474055!3d-32.585005316845546!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a2d877cbaf7ff9b%3A0x504f0b535df4420!2sFalcon%20WA%206210%2C%20Australia!5e0!3m2!1sen!2snp!4v1748761688102!5m2!1sen!2snp'
  },
  {
    name: 'Halls Head',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d53813.83110343188!2d115.65187050157132!3d-32.54311747688986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a327bd3a2cf3873%3A0x504f0b535df45b0!2sHalls%20Head%20WA%206210%2C%20Australia!5e0!3m2!1sen!2snp!4v1748761718299!5m2!1sen!2snp'
  },
  {
    name: 'Madora Bay',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26928.18573764576!2d115.73226398011529!3d-32.47207076656973!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a327e769991e5df%3A0x504f0b535df4a10!2sMadora%20Bay%20WA%206210%2C%20Australia!5e0!3m2!1sen!2snp!4v1748761743741!5m2!1sen!2snp'
  },
  {
    name: 'Greenfields',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26912.053084622756!2d115.74290868028618!3d-32.525969736788774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a327c22013a334d%3A0x504f0b535df4550!2sGreenfields%20WA%206210%2C%20Australia!5e0!3m2!1sen!2snp!4v1748761775195!5m2!1sen!2snp'
  },
  {
    name: 'Erskine',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26899.46061794741!2d115.67905878041944!3d-32.56798580257656!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a3278dd6a839c6f%3A0x504f0b535df4400!2sErskine%20WA%206210%2C%20Australia!5e0!3m2!1sen!2snp!4v1748761804061!5m2!1sen!2snp'
  },
  {
    name: 'Port Kennedy',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d53916.730386107!2d115.70845874937669!3d-32.37102705739398!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a3286b23e15f8fd%3A0x504f0b535df4f50!2sPort%20Kennedy%20WA%206172%2C%20Australia!5e0!3m2!1sen!2snp!4v1748761827321!5m2!1sen!2snp'
  },
  {
    name: 'Secret Harbour',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13473.935632679742!2d115.74577620367653!3d-32.40619356494812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a3280d326580f8d%3A0x504f0b535df5090!2sSecret%20Harbour%20WA%206173%2C%20Australia!5e0!3m2!1sen!2snp!4v1748761852379!5m2!1sen!2snp'
  }
];

const LocationMap = () => {
  const [selectedLocation, setSelectedLocation] = useState('Mandurah');
  const currentLocation = locations.find(loc => loc.name === selectedLocation) || locations[0];

  const locationColumns = [
    locations.slice(0, Math.ceil(locations.length / 2)),
    locations.slice(Math.ceil(locations.length / 2))
  ];

  return (
    <div className="bg-white dark:bg-gray-900 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Content Column */}
        <div className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              Our Service Areas
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-lg">
              We proudly serve these locations in and around Mandurah. Click on any location to view it on the map.
            </p>
          </div>

          {/* Location List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {locationColumns.map((column, colIndex) => (
              <div key={`col-${colIndex}`} className="space-y-2">
                {column.map(location => (
                  <button
                    key={location.name}
                    onClick={() => setSelectedLocation(location.name)}
                    className={`text-left w-full py-2 px-4 rounded transition-colors duration-200 ${
                      selectedLocation === location.name
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-l-4 border-blue-500 dark:border-blue-400'
                        : 'text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800'
                    }`}
                  >
                    <span className="flex items-center">
                      <svg
                        className={`w-4 h-4 mr-2 ${
                          selectedLocation === location.name
                            ? 'text-blue-500 dark:text-blue-400'
                            : 'text-gray-400 dark:text-gray-500'
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      {location.name}
                    </span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Map Column */}
        <div className="h-80 sm:h-96 lg:h-full rounded-lg overflow-hidden shadow-lg relative">
          <iframe
            src={currentLocation.embedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`Map of ${currentLocation.name}`}
            className="absolute inset-0"
          ></iframe>
          <div className="absolute top-4 left-4 bg-white dark:bg-gray-800/80 backdrop-blur-sm px-3 py-2 rounded shadow-sm">
            <h4 className="font-bold text-blue-700 dark:text-blue-300 text-sm flex items-center">
              <svg
                className="w-4 h-4 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              {currentLocation.name}
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationMap;