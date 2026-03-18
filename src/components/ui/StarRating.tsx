interface StarRatingProps {
  rating: number
  max?: number
}

export const StarRating = ({ rating, max = 5 }: StarRatingProps) => (
  <div className="flex text-amber-400" aria-label={`${rating} de ${max} estrellas`}>
    {Array.from({ length: max }, (_, i) => (
      <span key={i}>{i < rating ? '★' : '☆'}</span>
    ))}
  </div>
)
