export const theme = {
  colors: {
    primary: {
      default: '#00FFB2', // Neon green
      hover: '#00CC8E',
      light: '#7AFFD1',
      dark: '#008C62'
    },
    secondary: {
      default: '#6E4AFF', // Electric purple
      hover: '#5735FF',
      light: '#9B82FF',
      dark: '#4C2BDB'
    },
    accent: {
      blue: '#00F0FF', // Neon blue
      pink: '#FF00E5', // Neon pink
      yellow: '#FFE600' // Neon yellow
    },
    background: {
      primary: '#0A0F1E', // Deep space blue
      secondary: '#141B2D',
      glass: 'rgba(20, 27, 45, 0.7)'
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#B8C7E0',
      accent: '#00FFB2'
    }
  },
  glass: {
    background: 'rgba(20, 27, 45, 0.7)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(12px)',
  },
  gradients: {
    primary: 'linear-gradient(135deg, #00FFB2 0%, #6E4AFF 100%)',
    glow: 'radial-gradient(circle, rgba(0, 255, 178, 0.15) 0%, rgba(110, 74, 255, 0.15) 100%)'
  },
  animation: {
    transition: 'all 0.3s ease-in-out',
    hover: 'transform 0.2s ease-in-out',
    glow: 'glow 1.5s ease-in-out infinite alternate'
  }
}