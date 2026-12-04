import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";

function Rating({ rating }: { rating: number }) {
  const rate = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      rate.push(<FaStar key={i} className="text-[#ffa41c]" />);
    } else if (rating >= i - 0.5) {
      rate.push(<FaStarHalfAlt key={i} className="text-[#ffa41c]" />);
    } else {
      rate.push(<FaRegStar key={i} className="text-[#ffa41c]" />);
    }
  }
  return (
    <div className="flex">
      <span className="flex pr-1">{rating}</span>
      {rate}
    </div>
  );
}

export default Rating;
