import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from './Card';

interface SummaryCardProps {
  title: string;
  count: number;
  icon: React.ReactNode;
  route?: string;
  onClick?: () => void;
  color?: string;
  borderColor?: string;
  textColor?: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({
  title,
  count,
  icon,
  route,
  onClick,
  color,
  borderColor,
  textColor,
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (route) {
      navigate(route);
    }
  };

  return (
    <Card
      onClick={handleClick}
      className={`p-6 rounded-lg cursor-pointer transition-all hover:shadow-md ${color} ${borderColor} ${textColor} hover:border-b-2 hover:shadow-xl `}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold mt-2">{count.toLocaleString()}</p>
        </div>
        <div className="text-4xl opacity-75">{icon}</div>
      </div>
    </Card>
  );
};

export default SummaryCard;





















