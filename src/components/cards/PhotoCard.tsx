import React from 'react';
import { FeatureCard } from './FeatureCard';
import { Camera } from 'lucide-react';

interface PhotoCardProps {
  image: string;
  title: string;
  location?: string;
  onClick?: () => void;
  className?: string;
}

export const PhotoCard: React.FC<PhotoCardProps> = ({ image, title, location, onClick, className }) => {
  return (
    <FeatureCard onClick={onClick} className={`p-0 overflow-hidden group ${className}`}>
      <img 
        src={image} 
        alt={title} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
      
      <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform">
        <div className="flex items-center gap-2 text-white/70 text-xs uppercase tracking-widest mb-1">
          <Camera size={12} />
          <span>Photography</span>
        </div>
        <h3 className="text-white font-bold text-lg">{title}</h3>
        {location && <p className="text-white/50 text-xs mt-1">{location}</p>}
      </div>
    </FeatureCard>
  );
};

