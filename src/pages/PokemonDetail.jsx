import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
  Container,
  BackButton,
  DetailWrapper,
  PokemonTitle,
  PokemonImage,
  InfoSection,
  AbilitiesSection,
  AbilityItem,
  Loading,
  ErrorMessage,
  ErrorButton
} from './PokemonDetail.styles';

export default function PokemonDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState(null);
  const [abilitiesDetails, setAbilitiesDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        
        if (!res.ok) {
          throw new Error('Pokémon não encontrado!');
        }
        
        const data = await res.json();
        setPokemon(data);

        const abilities = await Promise.all(
          data.abilities.map(async ({ ability }) => {
            try {
              const res = await fetch(ability.url);
              if (!res.ok) throw new Error('Erro ao buscar habilidade');
              
              const detail = await res.json();
              const description = detail.effect_entries.find(e => e.language.name === 'en');
              return {
                name: ability.name,
                description: description?.effect || 'Sem descrição disponível'
              };
            } catch (err) {
              console.error(`Erro ao buscar habilidade ${ability.name}:`, err);
              return {
                name: ability.name,
                description: 'Erro ao carregar descrição'
              };
            }
          })
        );
        setAbilitiesDetails(abilities);
      } catch (err) {
        setError(err.message);
        console.error('Erro ao buscar detalhes:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <Container>
        <Loading>⏳ Carregando detalhes do pokémon...</Loading>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <ErrorMessage>
          ❌ {error}
          <ErrorButton onClick={() => navigate('/')}>
            Voltar para lista
          </ErrorButton>
        </ErrorMessage>
      </Container>
    );
  }

  if (!pokemon) return null;

  return (
    <Container>
      <BackButton onClick={() => navigate(-1)}>
        ← Voltar
      </BackButton>
      
      <DetailWrapper>
        <PokemonTitle>{pokemon.name}</PokemonTitle>
        <PokemonImage 
          src={pokemon.sprites.front_default} 
          alt={pokemon.name}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/250?text=Sem+imagem';
          }}
        />
        
        <InfoSection>
          <p>
            <strong>Tipo:</strong> {pokemon.types.map(t => t.type.name).join(', ')}
          </p>
          
          <p>
            <strong>Altura:</strong> {pokemon.height / 10}m
          </p>
          
          <p>
            <strong>Peso:</strong> {pokemon.weight / 10}kg
          </p>
          
          <p>
            <strong>Movimentos (10 primeiros):</strong> {pokemon.moves.map(m => m.move.name).slice(0, 10).join(', ')}
          </p>
        </InfoSection>
        
        <AbilitiesSection>
          <h3>Habilidades:</h3>
          <ul>
            {abilitiesDetails.map((a, index) => (
              <AbilityItem key={index}>
                <strong>{a.name}:</strong> {a.description}
              </AbilityItem>
            ))}
          </ul>
        </AbilitiesSection>
      </DetailWrapper>
    </Container>
  );
}