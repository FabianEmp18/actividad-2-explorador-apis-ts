import { useState, useEffect } from "react"

interface SearchBarProps {
  onSearch: (term: string) => void
}

function SearchBar({ onSearch }: SearchBarProps) {
  const [searchTerm, setSearchTerm] = useState<string>("")

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value)
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(searchTerm)
    }, 800)

    return () => clearTimeout(timer)
  }, [searchTerm, onSearch])

  return (
    <div className="search-container">
      <input
        type="text"
        value={searchTerm}
        onChange={handleChange}
        placeholder="Buscar personaje..."
      />
    </div>
  )
}

export default SearchBar