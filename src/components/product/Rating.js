export default function Rating({ rating }) {
  return (
    <>
      {[...Array(5)].map((_, index) => {
        return index < rating ? (
          <i
            key={index}
            className="text-lg bi bi-star-fill text-yellow-500 mr-1"
          ></i>
        ) : (
          <i
            key={index}
            className="text-lg bi bi-star text-yellow-500 mr-1"
          ></i>
        );
      })}
    </>
  );
}
