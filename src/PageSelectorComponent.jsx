import React, { useState } from 'react';

const PageSelectorComponent = () => {
  const [allPagesChecked, setAllPagesChecked] = useState(false);
  const [pageChecked, setPageChecked] = useState([false, false, false, false]);

  const toggleAllPages = () => {
    const newValue = !allPagesChecked;
    setAllPagesChecked(newValue);
    setPageChecked([newValue, newValue, newValue, newValue]);
  };

  const togglePage = (index) => {
    const newPageChecked = [...pageChecked];
    newPageChecked[index] = !newPageChecked[index];
    setPageChecked(newPageChecked);
    
    // Update "All pages" checkbox based on individual pages
    setAllPagesChecked(newPageChecked.every(checked => checked));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-8 font-['Montserrat']">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        {/* All pages header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-2">
          <span className="text-base text-gray-800 font-medium">All pages</span>
          <button
            onClick={toggleAllPages}
            className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-all ${
              allPagesChecked
                ? 'bg-gray-800 border-gray-800'
                : 'bg-white border-gray-300 hover:border-gray-400'
            }`}
          >
            {allPagesChecked && (
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M5 13l4 4L19 7"></path>
              </svg>
            )}
          </button>
        </div>

        {/* Individual pages */}
        <div className="space-y-0 mb-6">
          {['Page 1', 'Page 2', 'Page 3', 'Page 4'].map((page, index) => (
            <div
              key={page}
              className="flex items-center justify-between py-4 border-b border-gray-100"
            >
              <span className="text-base text-gray-800 font-normal">{page}</span>
              <button
                onClick={() => togglePage(index)}
                className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-all ${
                  pageChecked[index]
                    ? 'bg-gray-800 border-gray-800'
                    : 'bg-white border-gray-300 hover:border-gray-400'
                }`}
              >
                {pageChecked[index] && (
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M5 13l4 4L19 7"></path>
                  </svg>
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Done button */}
        <button className="w-full bg-[#FDB913] hover:bg-[#E5A611] text-gray-900 font-semibold py-4 px-6 rounded-lg transition-colors text-base">
          Done
        </button>
      </div>
    </div>
  );
};

export default PageSelectorComponent;