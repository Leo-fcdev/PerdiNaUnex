# PerdiNaUnex — Achados e Perdidos do Campus

Protótipo funcional multiplataforma desenvolvido em **React Native + Expo + React Native Web (TypeScript)** com uma única base de código responsiva para **computador (navegador)** e **celular (Android via Expo Go ou visualização mobile no navegador)**.

## Identidade visual (Figma)
- **Cores principais**: Azul-marinho Unex (`#14133C`), Verde-limão destaque (`#99E508`), Fundo neutro (`#F5F6FA`) e Superfície branca (`#FFFFFF`).
- **Tipografia**: **Sora** (títulos e botões) e **DM Sans** (corpo e legendas).
- **Layout adaptativo**:
  - **Computador (`>= 768px`)**: menu lateral fixo em azul-marinho com destaque verde-limão, conteúdo centralizado e cards organizados em grade (2 ou 3 colunas).
  - **Celular (`< 768px`)**: navegação inferior com pílula verde-limão no item ativo, layout vertical e cards em coluna única otimizados ao toque.

## Funcionalidades incluídas
- **Tela Inicial**: saudação, busca em destaque, atalhos **Perdi algo** e **Achei algo**, filtros por categoria e listagem de objetos recentes.
- **Pesquisa de Objetos**: busca em tempo real por nome, descrição ou local; filtro por tipo (`Todos`, `Encontrados`, `Perdidos`) e por categoria.
- **Cadastro de Objetos**: formulário validado com tipo (`Encontrado` ou `Perdido`), nome, descrição, categoria, local (com sugestões do campus), data e integração à **câmera** e **galeria** do dispositivo via `expo-image-picker`.
- **Detalhes do Objeto**: foto ampliada, badges de status/tipo, categoria, local, data, instruções de retirada e modal interativo para demonstrar interesse ou entrar em contato.
- **Minhas Solicitações & Painel do Balcão**: acompanhamento em memória de reivindicações enviadas, itens cadastrados na sessão e aprovação/recusa no painel da secretaria.

## Estrutura do projeto
```text
PerdiNaUnex/
├── App.tsx
├── app.json
├── package.json
├── assets/
│   └── items/              # 8 ilustrações locais dos objetos fictícios
└── src/
    ├── components/         # Button, CategoryChip, ClaimModal, InputField, ItemCard, Logo, ResponsiveLayout, SearchBar, StatusBadge
    ├── context/            # ItemsContext (estado em memória com React Hooks)
    ├── data/               # mockItems.ts (8 objetos iniciais + categorias + locais)
    ├── navigation/         # AppNavigator.tsx
    ├── screens/            # HomeScreen, SearchScreen, RegisterScreen, DetailsScreen, RequestsScreen, DeskPanelScreen
    ├── styles/             # theme.ts (paleta, tipografia, bordas, sombras e breakpoints)
    └── types/              # index.ts
```

## Como executar

### 1. Instalar dependências
Certifique-se de ter o **Node.js 18+** instalado. Na pasta do projeto:
```bash
npm install
```

### 2. Executar no computador (Navegador Web)
```bash
npm run web
```
O Expo abrirá o aplicativo no navegador (geralmente em `http://localhost:8081`).
- Para visualizar a **interface de celular** no computador, pressione **F12** (DevTools) e ative o modo responsivo (**Toggle Device Toolbar** / `Ctrl+Shift+M`), selecionando um celular (ex.: 390×844). O layout mudará automaticamente da barra lateral para a navegação inferior mobile.

### 3. Executar no Android com Expo Go
```bash
npm start
```
1. Instale o aplicativo **Expo Go** na Google Play Store no seu celular Android.
2. Conecte o computador e o celular na **mesma rede Wi-Fi**.
3. Escaneie o **QR Code** exibido no terminal pelo Expo Go.
