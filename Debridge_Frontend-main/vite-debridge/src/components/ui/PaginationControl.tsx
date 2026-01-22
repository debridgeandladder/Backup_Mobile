import React from 'react';

interface PaginationControlProps {
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  } | null;
  currentPage: number;
  currentLimit: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  limitOptions?: number[];
  currentCount?: number;
}

export const PaginationControl: React.FC<PaginationControlProps> = ({
  pagination,
  currentPage,
  currentLimit,
  onPageChange,
  onLimitChange,
  limitOptions = [10, 20, 50, 100],
  currentCount,
}) => {
  const handlePrevPage = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (pagination && currentPage < pagination.totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const handleLimitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLimit = Number(e.target.value);
    onLimitChange(newLimit);
  };

  return (
    <div>
      <p className="text-sm text-text-sub-light dark:text-text-sub-dark text-center">
        Showing {currentCount} out of {pagination?.total} results
      </p>
      <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 dark:border-gray-700">

        <div className="text-sm text-text-sub-light dark:text-text-sub-dark">
          Showing{' '}
          <select
            value={currentLimit}
            onChange={handleLimitChange}
            className="inline-block border rounded-sm bg-gray-200 font-medium outline-none hover:underline cursor-pointer"
          >
            {limitOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>{' '}
          results per page
        </div>
        {pagination && (
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrevPage}
              disabled={currentPage <= 1}
              className="px-3 py-1 text-sm border rounded disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-sm text-text-paragraph-light dark:text-text-paragraph-dark">
              Page {currentPage} of {pagination.totalPages}
            </span>
            <button
              onClick={handleNextPage}
              disabled={currentPage >= pagination.totalPages}
              className="px-3 py-1 text-sm border rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>

  );
};

export default PaginationControl;
