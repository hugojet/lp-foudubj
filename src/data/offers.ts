import type { LucideIcon } from 'lucide-react'
import {
  Bot,
  UserPlus,
  AtSign,
  Gamepad2,
  Wallet,
  MessageCircle,
} from 'lucide-react'

export type TimelineStep = {
  label: string
  icon: LucideIcon
}

export type Offer = {
  id: string
  badge: string
  title: string
  highlight: string
  perks: string[]
  cta: string
  ctaHref: string
  timeline: TimelineStep[]
  conditions?: {
    items: string[]
    warning?: string
  }
}

const OFFER_LINK = 'http://t.me/foudublackjack_bonus_bot'

export const offers: Offer[] = [
  {
    id: 'bonus-20',
    badge: 'Offre 1',
    title: '20€ déposés = 20€ bonus',
    highlight: 'Bonus 1:1',
    perks: [
      'Réservé à la communauté',
      'Activation via le bot',
      'Idéal pour démarrer',
    ],
    cta: 'Obtenir les 20€',
    ctaHref: OFFER_LINK,
    conditions: {
      items: [
        '20€ dépôt mini pour en profiter',
        '20€ de wager pour activer le bonus',
        'Bonus récupérable dans VIP Stake',
        '3€ par jour pendant 7 jours (pas de condition de retrait)',
      ],
      warning:
        'Mettre son pseudo dans le bot après avoir wager les 20€ pour activer le bonus.',
    },
    timeline: [
      { label: 'Ouvrir le bot', icon: Bot },
      { label: 'Créer son compte Stake', icon: UserPlus },
      { label: 'Renseigner son pseudo Stake dans le bot', icon: AtSign },
      { label: 'Jouer !', icon: Gamepad2 },
    ],
  },
  {
    id: 'triple-deposit',
    badge: 'Offre 2',
    title: 'Dépôt triplé',
    highlight: 'x3 sur dépôt',
    perks: [
      'Dépôt entre 200€ et 1000€',
      'Validation via @lefoubonus',
      'Offre premium limitée',
    ],
    cta: 'Obtenir le dépôt triplé',
    ctaHref: OFFER_LINK,
    conditions: {
      items: [
        'Wager x35',
        'No Stake Originals',
        'Min dep : 200€, max dep : 1000€',
        'Versé dans le vault à 03h00 UTC+2',
      ],
      warning:
        'Pour que le bonus fonctionne : ne pas toucher au dépôt jusqu’à ce que le bonus soit versé.',
    },
    timeline: [
      { label: 'Envoyer un message à @lefoubonus', icon: MessageCircle },
      { label: 'Créer son compte Stake', icon: UserPlus },
      { label: 'Déposer entre 200€ et 1000€', icon: Wallet },
      { label: 'Jouer !', icon: Gamepad2 },
    ],
  },
]

export const faqs = [
  {
    question: 'Qui peut profiter de ces offres ?',
    answer:
      'Toute personne majeure faisant partie de la communauté et respectant les conditions de chaque offre.',
  },
  {
    question: 'Puis-je utiliser les deux offres ?',
    answer:
      'Oui, selon les conditions en vigueur. Chaque offre a son propre parcours d’activation.',
  },
  {
    question: 'Comment recevoir mon bonus ?',
    answer:
      'Suis les étapes de l’offre choisie. Le bonus est validé après vérification via le bot ou @lefoubonus.',
  },
  {
    question: 'Le bonus est-il crédité immédiatement ?',
    answer:
      'Dès validation de ton parcours, le bonus est crédité rapidement sur ton compte Stake.',
  },
]
