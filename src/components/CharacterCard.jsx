function CharacterCard({ character, onSelect }) {
  return (
    <div className="">
      <div className="">
        {character.imageUrl ? (
          <img
            src={character.imageUrl}
            alt={character.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 animate-pulse rounded-lg">
            <p>No Image Found</p>
          </div>
        )}
        <div>
          <h3 className="mt-3 text-lg font-semibold text-cyan-700">
            {character.name}
          </h3>
          <button
            onClick={() => onSelect(character._id)}
            className="px-4 py-2 mt-3 bg-purple-200 text-purple-700 rounded-lg hover:bg-purple-300 transition"
            id={character._id}
          >
            About {character.name}
          </button>
        </div>
      </div>
    </div>
  );
}
export default CharacterCard;
