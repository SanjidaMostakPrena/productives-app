import React from 'react';
import { useNavigate } from 'react-router-dom';
import di from '../asset1/dl.png'
import si from '../asset1/si.png'
const AppCard = ({ app }) => {
  const navigate = useNavigate();

  if (!app) return null;

  const { image, title, ratingAvg, downloads, id } = app;

  const handleCardClick = () => {
    navigate(`/app/${id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="cursor-pointer bg-base-100 rounded-3xl hover:scale-105 transition ease-in-out p-4 shadow-sm"
    >
      <figure className="h-[300px] mb-2 overflow-hidden">
        <img
          src={image.replace('../../public')}
          alt={title}
          className="rounded-xl w-full object-cover"
        />
      </figure>

      <h2 className="mb-4 font-medium">{title}</h2>

      <div className="flex justify-between mb-2">
        <button className="btn p-1 text-[#FF8811] bg-[#FFF0E1] gap-1 rounded-lg min-w-[100px] min-h-[30px] flex items-center justify-center">
          <img src={di} alt="star" className="w-4 h-4" />
          <span>{ratingAvg}</span>
        </button>
        <button className="btn p-1 text-[#00D390] bg-[#F1F5E8] gap-1 rounded-lg min-w-[100px] min-h-[30px] flex items-center justify-center">
          <img src={si} alt="download" className="w-4 h-4" />
          <span>{downloads}M</span>
        </button>

      </div>
    </div>
  );
};

export default AppCard;
