import { useState } from "react";
import { Star } from "lucide-react";

function StarRatingComponent({
    rating = 0,
    onRatingChange,
    size = 20,
    readOnly = false,
}) {
    const [hoverRating, setHoverRating] = useState(0);

    const activeRating = hoverRating || rating;

    return (
        <div classname="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    size={size}
                    className={`cursor-pointer ${
                        star <= activeRating
                        ? "fill-yellow-500 text-yellow-400"
                        : "text-gray-300"
                    } ${readOnly ? "cursor-pointer" : ""}`}
                    onMouseEnter={() => !readOnly && setHoverRating(star)}
                    onMouseLeave={() => !readOnly && setHoverRating(0)}
                    onClick={() => !readOnly && onRatingChange(star)}
                />
            ))}
        </div>
    );
}

export default StarRatingComponent;