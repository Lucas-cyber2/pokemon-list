📋 Aplicação web Single Page Application (SPA) desenvolvida em React.js que consome a PokeAPI para exibir uma lista interativa de Pokémons. O projeto permite visualizar informações detalhadas de cada Pokémon, alternar entre temas claro e escuro, e navegar de forma fluida entre as páginas.

🏠 Página Principal (Home)

✅ Listagem de Pokémons em cards visuais
✅ Carregamento paginado (10 Pokémons por vez)
✅ Botão "Carregar mais" para buscar novos Pokémons
✅ Alternador de tema

🛠️ Ferramentas Utilizadas

React.js
Context API
styled-components
react-router-dom
PokeAPI
Vite

💡 Decisões de Desenvolvimento

Separação de Componentes, estilos e contextos em pastas separadas
Componentização: Cada elemento visual é um styled-component independente
Custom Hooks: useTheme() facilita o acesso ao contexto em qualquer componente
useState: Para estados locais (loading, error, dados dos Pokémons)


