import React from 'react';
import { Star } from 'lucide-react';

const StarRating = ({ rating = 0, onRate, readonly = true }) => {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => !readonly && onRate && onRate(star)}
          className={`${readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110 transition-transform'}`}
        >
          <Star
            size={14}
            className={`${
              star <= rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'
            }`}
          />
        </button>
      ))}
    </div>
  );
};

export default StarRating;
