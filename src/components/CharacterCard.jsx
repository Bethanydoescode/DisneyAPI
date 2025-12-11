function CharacterCard({ character, onSelect }) {
  return (
    <div className="">
      <div class="max-w-sm rounded overflow-hidden shadow-lg">
        {character.imageUrl ? (
          <img
            src={character.imageUrl}
            alt={character.name}
            className="w-full"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 animate-pulse rounded-lg">
            <p>No Image Found</p>
          </div>
        )}
  <div class="px-6 py-4">
    <div class="font-bold text-xl mb-2">{character.name}</div>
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
