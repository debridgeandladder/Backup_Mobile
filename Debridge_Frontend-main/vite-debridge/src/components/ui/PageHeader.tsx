 import React from 'react';
 import { useNavigate } from 'react-router-dom';
 import { Button } from './Button';
 import { ArrowLeft } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
    icon?: React.ReactNode;
  };
  back?: 'back' | string;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  action,
  back,
}) => {
  const navigate = useNavigate();

  const handleBackClick = () => {
    if (back === 'back') {
      window.history.back();
    } else if (back) {
      navigate(back);
    }
  };

  return (
    <div className="flex justify-between items-center">
      <div>
        {back && (
          <button
            onClick={handleBackClick}
            className="flex items-center text-text-sub-light dark:text-text-sub-dark hover:text-text-paragraph-light dark:hover:text-text-paragraph-dark mb-2 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </button>
        )}
        <h1 className="text-3xl font-display font-bold text-text-heading-light dark:text-text-heading-dark">
          {title}
        </h1>
        {description && (
          <p className="text-text-sub-light dark:text-text-sub-dark mt-2">
            {description}
          </p>
        )}
      </div>
      {action && (
        <Button onClick={action.onClick}>
          {action.icon && <span className="mr-2">{action.icon}</span>}
          {action.label}
        </Button>
      )}
    </div>
  );
};

export default PageHeader;