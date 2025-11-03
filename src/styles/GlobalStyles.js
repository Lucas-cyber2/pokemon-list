import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  * {
    transition: background-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
  }

  body {
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: ${({ theme }) => theme.gradient};
    color: ${({ theme }) => theme.text};
    min-height: 100vh;
  }

  h1 {
    text-align: center;
    font-size: 3rem;
    margin: 3rem 0 2rem;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
    color: ${({ theme }) => theme.titleColor};
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }

  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-10px); }
    75% { transform: translateX(10px); }
  }

  @keyframes fadeInDown {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes bounceIn {
    0% {
      transform: scale(0);
    }
    50% {
      transform: scale(1.1);
    }
    100% {
      transform: scale(1);
    }
  }
`;

export const lightTheme = {
  gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  text: '#1f2937',
  titleColor: 'white',
  cardBg: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 240, 250, 0.95) 100%)',
  cardBorder: 'rgba(255, 255, 255, 0.8)',
  cardShadow: '0 8px 16px rgba(0, 0, 0, 0.1), 0 4px 8px rgba(0, 0, 0, 0.08)',
  cardHoverShadow: '0 16px 32px rgba(102, 126, 234, 0.25), 0 8px 16px rgba(118, 75, 162, 0.15)',
  cardHoverBorder: 'rgba(102, 126, 234, 0.5)',
  cardTextColor: '#1e293b',
  cardTextShadow: '0 1px 2px rgba(255, 255, 255, 0.8)',
  buttonBg: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
  buttonText: '#78350f',
  loadMoreBg: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
  loadMoreText: 'white',
  errorBg: '#fee2e2',
  errorText: '#991b1b',
  errorBorder: '#f87171',
  errorButtonBg: '#dc2626',
  infoBg: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
  abilityBg: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
  abilityNameColor: '#3b82f6',
  detailBg: 'rgba(255, 255, 255, 0.95)',
  detailShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
  detailBorder: 'transparent',
  backButtonBg: 'linear-gradient(135deg, #e5e7eb 0%, #d1d5db 100%)',
  backButtonText: '#1f2937',
  loadingColor: 'white',
};

export const darkTheme = {
  gradient: 'linear-gradient(135deg, #1e3a8a 0%, #7c2d12 100%)',
  text: '#f3f4f6',
  titleColor: '#e0e7ff',
  cardBg: 'linear-gradient(135deg, rgba(30, 41, 59, 0.9) 0%, rgba(51, 65, 85, 0.9) 100%)',
  cardBorder: 'rgba(99, 102, 241, 0.3)',
  cardShadow: '0 8px 16px rgba(0, 0, 0, 0.5), 0 4px 8px rgba(0, 0, 0, 0.3)',
  cardHoverShadow: '0 16px 32px rgba(99, 102, 241, 0.5), 0 8px 16px rgba(139, 92, 246, 0.3)',
  cardHoverBorder: 'rgba(139, 92, 246, 0.6)',
  cardTextColor: '#e0e7ff',
  cardTextShadow: '0 2px 4px rgba(0, 0, 0, 0.5)',
  buttonBg: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
  buttonText: '#dbeafe',
  loadMoreBg: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
  loadMoreText: 'white',
  errorBg: 'rgba(127, 29, 29, 0.8)',
  errorText: '#fecaca',
  errorBorder: '#dc2626',
  errorButtonBg: '#ef4444',
  infoBg: 'rgba(15, 23, 42, 0.6)',
  abilityBg: 'rgba(15, 23, 42, 0.6)',
  abilityNameColor: '#818cf8',
  detailBg: 'rgba(30, 41, 59, 0.8)',
  detailShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
  detailBorder: 'rgba(255, 255, 255, 0.1)',
  backButtonBg: 'rgba(30, 41, 59, 0.8)',
  backButtonText: '#f3f4f6',
  loadingColor: '#cbd5e1',
};