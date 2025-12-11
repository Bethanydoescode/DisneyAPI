import { useEffect, useState } from "react";
import CharacterGrid from "./components/CharacterGrid";
import disneyService from "./api/disneyService";
import CharacterDetails from "./components/CharacterDetails";
import SearchBar from "./components/SearchBar";

function App() {
  const [characters, setCharacters] = useState([]);
  const [error, setError] = useState(null);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleSelectCharacter = (id) => {
    disneyService.getById(id).then((response) => {
      setSelectedCharacter(response.data);
      setModalOpen(true);
    });
  };

  const loadAllCharacters = () => {
    disneyService
      .getAll()
      .then((allCharacters) => {
        const allChars = allCharacters.data;
        const sortedChars = allChars.sort((a, b) => {
          return a.name.localeCompare(b.name);
        });
        setCharacters(sortedChars, console.log(sortedChars));
      })
      .catch((err) => {
        setError(err.message, "Error fetching characters");
      });
  };

  const handleSearch = (query) => {
    if (!query.trim()) {
      loadAllCharacters();
      return;
    }

    disneyService.search(1, 7000, query).then((res) => {
      const sorted = res.data.sort((a, b) => a.name.localeCompare(b.name));
      setCharacters(sorted);
    });
  };

  useEffect(() => {
    loadAllCharacters();
  }, []);

  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <div className="flex mb-6">
        <h2 className="text-center mx-auto ">Disney Characters</h2>

        <SearchBar onSearch={handleSearch} />
      </div>

      {/* grid */}

      <CharacterGrid
        characters={characters}
        onSelectCharacter={handleSelectCharacter}
      />

      {modalOpen && (
        <CharacterDetails
          character={selectedCharacter}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
