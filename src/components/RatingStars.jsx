export default function RatingStars({ rating }) {
  return (
    <div className="flex space-x-1 text-yellow-500 text-sm sm:text-base md:text-lg">
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star}>{star <= rating ? "★" : "☆"}</span>
      ))}
    </div>
  );
}
