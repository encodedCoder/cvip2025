const AwardCard = ({ award }) => {
  // Split authors by comma and display each on a new line
  const authors = award.awardeeName.split("), ").map((author, index, arr) => {
    // Add back the closing parenthesis except for the last item
    return index < arr.length - 1 ? author + ")" : author;
  });

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow h-full">
      <div className="text-center">
        {/* Award Type Heading */}
        <h3 className="text-2xl font-bold text-blue-800 mb-6">
          {award.awardType}
        </h3>

        {/* Paper ID and Title */}
        <p className="text-lg text-gray-700 mb-4">
          <span className="font-semibold">Paper ID {award.paperId}:</span>{" "}
          {award.paperTitle}
        </p>

        {/* Awardee Names - one per line */}
        <div>
          {authors.map((author, index) => (
            <p key={index} className="text-lg font-semibold text-gray-900">
              {author.trim()}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AwardCard;
