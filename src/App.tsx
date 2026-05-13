import { useState } from 'react'

import Header from './components/Header'
import Footer from './components/Footer'
import SearchBar from './components/SearchBar'
import CharacterGrid from './components/CharacterGrid'

import { useCharacters } from './hooks/useCharacters'

function App() {
  const [searchTerm, setSearchTerm] = useState<string>('')

  const { characters, loading, error } = useCharacters(searchTerm)

  const isEmpty =
    !loading &&
    !error &&
    characters.length === 0

  return (
    <>
      <Header />

      <main>
        <SearchBar onSearch={setSearchTerm} />

        {loading && (
          <div className="search-status-container">
            <div className="loading">
              Buscando personajes...
            </div>
          </div>
        )}

        {error && (
          <div className="search-status-container">
            <div className="error">
              {error}
            </div>
          </div>
        )}

        {isEmpty && (
          <div className="search-status-container">
            <div className="empty">
              No se encontraron personajes
            </div>
          </div>
        )}

        <CharacterGrid characters={characters} />
      </main>

      <Footer />
    </>
  )
}

export default App