import React from 'react';

export const EmptyState: React.FC<{ message: string, subMessage?: string }> = ({ message, subMessage }) => (
  <div className="text-center py-16 px-4">
    <div className="mx-auto h-24 w-24 text-gray-300 mb-4">
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    </div>
    <h3 className="mt-2 text-sm font-medium text-gray-900">{message}</h3>
    {subMessage && <p className="mt-1 text-sm text-gray-500">{subMessage}</p>}
  </div>
);