// Dados estáticos dos pilotos de Fórmula 1
// Imagens salvas localmente na pasta assets/

export const pilots = [
  {
    id: 1,
    name: 'Max Verstappen',
    description: 'Tricampeão mundial pela Red Bull Racing. Dominante em qualificação e corrida, com pilotagem agressiva e precisa.',
    team: 'Red Bull Racing',
    country: '🇳🇱 Holanda',
    stars: 5,
    image: require('./assets/verstappen.jpg'),
  },
  {
    id: 2,
    name: 'Lewis Hamilton',
    description: 'Heptacampeão mundial, o maior vencedor da história da F1. Lenda viva com mais de 100 vitórias na categoria.',
    team: 'Ferrari',
    country: '🇬🇧 Reino Unido',
    stars: 5,
    image: require('./assets/hamilton.jpg'),
  },
  {
    id: 3,
    name: 'Charles Leclerc',
    description: 'Piloto de ponta da Ferrari, conhecido por suas qualifying impecáveis. Um dos talentos mais promissores da geração atual.',
    team: 'Ferrari',
    country: '🇲🇨 Mônaco',
    stars: 4,
    image: require('./assets/leclerc.jpg'),
  },
  {
    id: 4,
    name: 'Lando Norris',
    description: 'Jovem estrela da McLaren, campeão da temporada 2025. Rapidez natural aliada a uma consistência crescente nas corridas.',
    team: 'McLaren',
    country: '🇬🇧 Reino Unido',
    stars: 4,
    image: require('./assets/norris.jpg'),
  },
  {
    id: 5,
    name: 'Fernando Alonso',
    description: 'Bicampeão mundial e um dos maiores pilotos de todos os tempos. Experiência e inteligência de corrida incomparáveis.',
    team: 'Aston Martin',
    country: '🇪🇸 Espanha',
    stars: 5,
    image: require('./assets/alonso.jpg'),
  },
];
