import styled from 'styled-components';

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  min-height: 100vh;
`;

export const BackButton = styled.button`
  margin-bottom: 2rem;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  background: ${({ theme }) => theme.backButtonBg};
  color: ${({ theme }) => theme.backButtonText};
  border: ${({ theme }) => theme.detailBorder !== 'transparent' ? `1px solid ${theme.detailBorder}` : 'none'};

  &:hover {
    transform: translateX(-8px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  }
`;

export const DetailWrapper = styled.div`
  max-width: 700px;
  margin: 0 auto;
  text-align: center;
  padding: 2rem;
  border-radius: 20px;
  backdrop-filter: blur(10px);
  background: ${({ theme }) => theme.detailBg};
  box-shadow: ${({ theme }) => theme.detailShadow};
  border: ${({ theme }) => theme.detailBorder !== 'transparent' ? `1px solid ${theme.detailBorder}` : 'none'};
`;

export const PokemonTitle = styled.h1`
  text-transform: capitalize;
  font-size: 3rem;
  margin-bottom: 1rem;
  animation: fadeInDown 0.5s ease;
  color: ${({ theme }) => theme.text};
`;

export const PokemonImage = styled.img`
  width: 250px;
  height: 250px;
  image-rendering: pixelated;
  animation: bounceIn 0.6s ease;
`;

export const InfoSection = styled.div`
  text-align: left;
  margin: 2rem 0;
  padding: 2rem;
  border-radius: 16px;
  background: ${({ theme }) => theme.infoBg};
  border: ${({ theme }) => theme.detailBorder !== 'transparent' ? `1px solid ${theme.detailBorder}` : 'none'};

  p {
    margin: 1rem 0;
    line-height: 1.8;
    font-size: 1.05rem;
  }
`;

export const AbilitiesSection = styled.div`
  text-align: left;
  margin-top: 2rem;

  h3 {
    margin-bottom: 1.5rem;
    font-size: 1.5rem;
  }

  ul {
    list-style: none;
    padding: 0;
  }
`;

export const AbilityItem = styled.li`
  padding: 1.25rem;
  margin: 0.75rem 0;
  border-radius: 12px;
  line-height: 1.7;
  transition: all 0.3s ease;
  background: ${({ theme }) => theme.abilityBg};
  border: ${({ theme }) => theme.detailBorder !== 'transparent' ? `1px solid ${theme.detailBorder}` : 'none'};

  &:hover {
    transform: translateX(8px);
    box-shadow: ${({ theme }) => 
      theme.abilityNameColor === '#3b82f6' 
        ? '0 4px 12px rgba(0, 0, 0, 0.1)' 
        : '0 4px 12px rgba(99, 102, 241, 0.3)'
    };
  }

  strong {
    text-transform: capitalize;
    font-size: 1.1rem;
    color: ${({ theme }) => theme.abilityNameColor};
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