import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  min-height: 100vh;
`;

export const ThemeToggleButton = styled.button`
  position: fixed;
  top: 1.5rem;
  right: 1.5rem;
  padding: 0.75rem 1.5rem;
  cursor: pointer;
  border: none;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  z-index: 1000;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
  background: ${({ theme }) => theme.buttonBg};
  color: ${({ theme }) => theme.buttonText};

  &::before {
    content: ${({ $isDark }) => $isDark ? "'🌙'" : "'☀️'"};
    font-size: 1.2rem;
  }

  &:hover {
    transform: scale(1.1) rotate(5deg);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
  }
`;

export const PokemonGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
  padding: 1rem;
`;

export const PokemonCard = styled(Link)`
  text-align: center;
  padding: 2rem 1.5rem;
  border-radius: 20px;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  text-decoration: none;
  color: inherit;
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(10px);
  background: ${({ theme }) => theme.cardBg};
  box-shadow: ${({ theme }) => theme.cardShadow};
  border: 2px solid ${({ theme }) => theme.cardBorder};

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
    opacity: 0;
    transition: opacity 0.4s ease;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
    transform: scaleX(0);
    transition: transform 0.4s ease;
  }

  &:hover::before {
    opacity: 1;
  }

  &:hover::after {
    transform: scaleX(1);
  }

  &:hover {
    transform: translateY(-12px) scale(1.05);
    box-shadow: ${({ theme }) => theme.cardHoverShadow};
    border-color: ${({ theme }) => theme.cardHoverBorder};
  }
`;

export const PokemonImage = styled.img`
  width: 120px;
  height: 120px;
  image-rendering: pixelated;
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
  position: relative;
  z-index: 1;

  ${PokemonCard}:hover & {
    transform: scale(1.2) rotate(5deg);
    filter: drop-shadow(0 8px 16px rgba(102, 126, 234, 0.4));
  }
`;

export const PokemonName = styled.p`
  margin-top: 1rem;
  font-weight: 700;
  text-transform: capitalize;
  font-size: 1.2rem;
  letter-spacing: 0.5px;
  position: relative;
  z-index: 1;
  color: ${({ theme }) => theme.cardTextColor};
  text-shadow: ${({ theme }) => theme.cardTextShadow};
`;

export const LoadMoreButton = styled.button`
  display: block;
  margin: 3rem auto;
  padding: 1rem 3rem;
  font-size: 1.1rem;
  font-weight: bold;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  background: ${({ theme }) => theme.loadMoreBg};
  color: ${({ theme }) => theme.loadMoreText};

  &:hover:not(:disabled) {
    transform: scale(1.08);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: scale(1);
  }
`;

export const Loading = styled.p`
  text-align: center;
  font-size: 1.3rem;
  padding: 2rem;
  animation: pulse 1.5s ease-in-out infinite;
  color: ${({ theme }) => theme.loadingColor};
`;

export const ErrorMessage = styled.div`
  padding: 1.5rem;
  border-radius: 12px;
  margin: 2rem auto;
  text-align: center;
  max-width: 500px;
  animation: shake 0.5s ease;
  background-color: ${({ theme }) => theme.errorBg};
  color: ${({ theme }) => theme.errorText};
  border: 2px solid ${({ theme }) => theme.errorBorder};
`;

export const ErrorButton = styled.button`
  margin-top: 1rem;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  background-color: ${({ theme }) => theme.errorButtonBg};
  color: white;

  &:hover {
    transform: scale(1.05);
  }
`;