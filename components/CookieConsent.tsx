'use client';

import React from "react";

export default function CookieConsent() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const accepted = typeof window !== 'undefined' && localStorage.getItem('cookie-consent') === 'accepted';
    if (!accepted) setVisible(true);
  }, []);

  if (!visible) return null;
  return (
    <div className="fixed inset-x-0 bottom-4 z-50">
      <div className="mx-auto max-w-3xl px-4">
        <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-lg p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            We use cookies to enhance your experience. By continuing, you agree to our cookie policy.
          </p>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => { localStorage.setItem('cookie-consent', 'accepted'); setVisible(false); }}
              className="px-3 py-1.5 rounded-md bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium"
            >
              Accept
            </button>
            <button
              onClick={() => setVisible(false)}
              className="px-3 py-1.5 rounded-md border border-gray-200 dark:border-gray-700 text-sm text-gray-700 dark:text-gray-300"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


