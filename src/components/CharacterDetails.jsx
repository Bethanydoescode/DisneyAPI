function CharacterDetails({ character, onClose }) {
  if (!character) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center "
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-lg relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
          onClick={onClose}
        >
          ✕
        </button>

        {/* Image */}
        <div className=" rounded-lg">
          <img
            src={character.imageUrl}
            alt={character.name}
            className="object-cover"
          />
        </div>

        {/* Name */}
        <h2 className="text-2xl font-bold text-center mt-4">
          {character.name}
          {character._id}
        </h2>

        {/* Films */}
        {character.films?.length > 0 && (
          <div className="mt-4">
            <h3 className="font-semibold">Films:</h3>
            <ul className="list-disc list-inside text-sm">
              {character.films.map((film, idx) => (
                <li key={idx}>{film}</li>
              ))}
            </ul>
          </div>
        )}

        {/* TV Shows */}
        {character.tvShows?.length > 0 && (
          <div className="mt-4">
            <h3 className="font-semibold">TV Shows:</h3>
            <ul className="list-disc list-inside text-sm">
              {character.tvShows.map((show, idx) => (
                <li key={idx}>{show}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default CharacterDetails;
