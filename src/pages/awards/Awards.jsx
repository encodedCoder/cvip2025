import awardsData from "../../data/awards.json";
import AwardCard from "../../components/awards/AwardCard";
import HeroSection from "../../components/HeroSection";

const Awards = () => {
  // Separate IAPR and CVIP awards
  const iaprAwards = awardsData.filter((award) =>
    award.awardType.toLowerCase().includes("iapr")
  );
  const cvipAwards = awardsData.filter((award) =>
    award.awardType.toLowerCase().includes("cvip")
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <HeroSection
        title="Awards"
        imageUrl="/iitropar-pics/iitropar-pic-7.jpg"
      />

      <div className="max-w-7xl mx-auto">
        {awardsData.length > 0 ? (
          <div className="flex flex-col gap-8">
            {/* IAPR Awards Row */}
            {iaprAwards.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {iaprAwards.map((award) => (
                  <AwardCard key={award.id} award={award} />
                ))}
              </div>
            )}

            {/* CVIP Awards Row */}
            {cvipAwards.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {cvipAwards.map((award) => (
                  <AwardCard key={award.id} award={award} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No awards found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Awards;
