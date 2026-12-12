import { COLORS } from "../constants/theme";

export interface TrainerStat {
  id: string;
  label: string;
  value: number;
  color: string;
}

export interface PokemonInfo {
  id: string;
  name: string;
  type: string;
  imageUrl: string;
  hpText: string;
  hpProgress: number;
  expText: string;
  expProgress: number;
}

export const TRAINER_DATA = {
  name: "Trainer Ash",
  location: "Pallet Town, Kanto Region",
  avatar: require("../../assets/Avatar.png"),
};

export const TRAINER_STATS: TrainerStat[] = [
  { id: "badges", label: "BADGES", value: 8, color: COLORS.primaryRed },
  { id: "pokedex", label: "POKÉDEX", value: 151, color: COLORS.primaryBlue },
  {
    id: "battles",
    label: "BATTLES\nWON",
    value: 342,
    color: COLORS.accentYellow,
  },
];

export const MY_TEAM: PokemonInfo[] = [
  {
    id: "pikachu",
    name: "Pikachu",
    type: "Electric",
    imageUrl:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
    hpText: "35/35",
    hpProgress: 100,
    expText: "Lvl 25",
    expProgress: 45,
  },
];