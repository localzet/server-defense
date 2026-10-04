# Server Defense Game

A browser-based tower defense game built with React, TypeScript, and Mantine UI.

## Features

- Interactive tower defense gameplay
- Real-time enemy pathfinding
- Resource management (gold, health)
- Wave-based difficulty progression
- Pause/Resume functionality
- Mobile responsive design

## Installation

```bash
npm install @hackathon/server-defense
```

## Usage

```tsx
import { ServerDefensePage } from '@hackathon/server-defense';

export function GamePage() {
  return <ServerDefensePage />;
}
```

## Development

```bash
cd web/src/pages/server-defense

# Build
npm run build

# Test
npm run test
```

## Project Structure

```
server-defense/
├── components/
│   ├── server-defense.page.tsx         # Main game component
│   ├── server-defense.store.tsx        # Game state (Zustand)
│   ├── server-defense.drawers.tsx      # UI modals/drawers
│   ├── server-defense.contants.ts      # Game constants
│   └── interfaces/
│       └── server-defense-store.interface.ts
├── connectors/
│   └── server-defense.page.connector.tsx
└── index.ts                             # Export
```

## Dependencies

- React 19+
- Mantine 8.2.4+
- Zustand
- Framer Motion
- Tabler Icons

## License

MIT

## Contributing

Contributions are welcome! Please see CONTRIBUTING.md for guidelines.
