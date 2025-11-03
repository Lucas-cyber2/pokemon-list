import { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import {
  Container,
  ThemeToggleButton,
  PokemonGrid,
  PokemonCard,
  PokemonImage,
  PokemonName,
  LoadMoreButton,
  Loading,
  ErrorMessage,
  ErrorButton
} from './Home.styles';

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [pokemons, setPokemons] = useState([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPokemons = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=10&offset=${offset}`);
      
      if (!res.ok) {
        throw new Error('Erro ao buscar pokémons. Tente novamente.');
      }
      
      const data = await res.json();
      setPokemons(prev => [...prev, ...data.results]);
    } catch (err) {
      setError(err.message);
      console.error('Erro ao buscar pokémons:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPokemons();
  }, [offset]);

  return (
    <Container>
      <ThemeToggleButton 
        onClick={toggleTheme}
        $isDark={theme === 'dark'}
        aria-label="Alternar entre tema claro e escuro"
      >
        Alternar tema
      </ThemeToggleButton>
      
      <h1>Lista de Pokémons</h1>
      
      {error && (
        <ErrorMessage>
          ❌ {error}
          <ErrorButton onClick={() => fetchPokemons()}>
            Tentar novamente
          </ErrorButton>
        </ErrorMessage>
      )}
      
      <PokemonGrid>
        {pokemons.map(pokemon => {
          const id = pokemon.url.split('/')[6];
          return (
            <PokemonCard key={id} to={`/pokemon/${id}`}>
              <PokemonImage 
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
                alt={pokemon.name}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/120?text=?';
                }}
              />
              <PokemonName>{pokemon.name}</PokemonName>
            </PokemonCard>
          );
        })}
      </PokemonGrid>
      
      {loading && <Loading>⏳ Carregando mais pokémons...</Loading>}
      
      <LoadMoreButton 
        onClick={() => setOffset(prev => prev + 10)}
        disabled={loading}
      >
        {loading ? 'Carregando...' : 'Carregar mais'}
      </LoadMoreButton>
    </Container>
  );
}