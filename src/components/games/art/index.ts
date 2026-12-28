import type { ComponentType } from 'react'
import type { GameId } from '@/data/games'
import { AbodeArt } from './AbodeArt'
import { GoldIronArt } from './GoldIronArt'
import { HubArt } from './HubArt'
import { IrregularsArt } from './IrregularsArt'
import { UiArt } from './UiArt'

export const GAME_ART: Record<GameId, ComponentType> = {
  irregulars: IrregularsArt,
  abode: AbodeArt,
  'gold-and-iron': GoldIronArt,
  hub: HubArt,
  'ui-showcase': UiArt,
}
