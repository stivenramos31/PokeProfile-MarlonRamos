# PokéProfile — Maquetación en React Native

Proyecto desarrollado para el **Examen de Reposición: Maquetación en React Native — "PokéProfile"**. Consiste en la maquetación de una interfaz móvil limpia, responsiva y modular a partir de una referencia visual, aplicando Flexbox, componentes reutilizables y estilos centralizados con TypeScript.

## Características implementadas

- **Barra superior (Header):** Ícono de Pokéball, título `"PokéProfile"` en rojo intenso, botón interactivo `"Logout"` con alerta nativa de confirmación y avatar circular del entrenador.
- **Perfil del entrenador:** Avatar circular centrado con borde y sombra suave, nombre `"Trainer Ash"` y ubicación `"Pallet Town, Kanto Region"`.
- **Tarjetas de estadísticas:** 3 columnas distribuidas equitativamente con Flexbox (`flex: 1`) y bordes redondeados:
  - `BADGES: 8` (rojo)
  - `POKÉDEX: 151` (azul)
  - `BATTLES WON: 342` (amarillo)
- **Sección "My Team":** Título alineado a la izquierda y tarjeta de **Pikachu** con acento superior amarillo, imagen centrada, etiqueta `"Electric"` y barras de progreso reutilizables:
  - `HP: 35/35` (100% en rojo)
  - `EXP: Lvl 25` (45% en azul)
- **Diseño responsivo:** Uso de `SafeAreaView`, `ScrollView`, `Flexbox`, `gap` y porcentajes dinámicos para adaptarse a distintos tamaños de pantalla.

## Estructura del proyecto

```text
PokeProfile-MarlonRamos/
├── App.tsx
├── assets/
│   └── ash.png
└── src/
    ├── constants/
    │   └── theme.ts                # Paleta de colores y sombras reutilizables
    ├── data/
    │   └── trainerData.ts          # Interfaces TypeScript y datos del perfil/equipo
    ├── components/
    │   ├── Header.tsx              # Barra superior fija con acción Logout
    │   ├── TrainerProfile.tsx      # Avatar, nombre y región del entrenador
    │   ├── StatCard.tsx            # Tarjeta reutilizable de estadísticas
    │   ├── ProgressBar.tsx         # Barra de progreso porcentual reutilizable
    │   └── PokemonCard.tsx         # Tarjeta del Pokémon (reutiliza ProgressBar)
    └── screens/
        └── PokeProfileScreen.tsx   # Pantalla principal que ensambla la vista
```

## Tecnologías utilizadas

- **React Native** + **Expo**
- **TypeScript**
- `react-native-safe-area-context`
- `@expo/vector-icons`

## Instalación y ejecución local

1. Clona el repositorio:
   ```bash
   git clone [https://github.com/stivenramos31/PokeProfile-MarlonRamos.git]
   cd PokeProfile-MarlonRamos
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo con Expo:
   ```bash
   npx expo start
   ```
4. Escanea el código QR con **Expo Go** en tu dispositivo Android o iOS.

## Video de evidencia

- **Enlace al video:** `https://youtu.be/SIHYhD7sR7U`

## Autor

**Marlon Ramos**