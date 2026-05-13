import { useState, useEffect } from 'react'
import { Character, ApiResponse } from '../types/character'

interface UseCharactersReturn {
  characters: Character[]
  loading: boolean
  error: string | null
}

export const useCharacters = (
  searchTerm: string = ''
): UseCharactersReturn => {

  const [characters, setCharacters] = useState<Character[]>([])

  const [loading, setLoading] = useState<boolean>(false)

  const [error, setError] = useState<string | null>(null)

  useEffect(() => {

    const fetchCharacters = async () => {

      try {

        setLoading(true)

        setError(null)

        const apiUrl = import.meta.env.VITE_API_URL

        const url = searchTerm.trim()
          ? `${apiUrl}?name=${searchTerm}`
          : apiUrl

        const response = await fetch(url)

        await new Promise(resolve =>
          setTimeout(resolve, 800)
        )

        if (!response.ok) {
          throw new Error(
            'No se encontraron personajes.'
          )
        }

        const data: ApiResponse =
          await response.json()

        setCharacters(data.results || [])

      } catch (err) {

        setCharacters([])

        setError(
          err instanceof Error
            ? err.message
            : 'Error desconocido'
        )

      } finally {

        setLoading(false)

      }

    }

    const debounce = setTimeout(() => {
      fetchCharacters()
    }, 500)

    return () => clearTimeout(debounce)

  }, [searchTerm])

  return {
    characters,
    loading,
    error
  }
}