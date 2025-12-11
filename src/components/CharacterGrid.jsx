import CharacterCard from "./CharacterCard";

function CharacterGrid({ characters, onSelectCharacter }) {
  if (!characters || characters.length === 0) {
    return <div className="small">No characters found.</div>;
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {characters.map((character) => (
        <CharacterCard
          key={character._id}
          character={character}
          onSelect={onSelectCharacter}
        />
      ))}
    </div>
  );
}

export default CharacterGrid;
