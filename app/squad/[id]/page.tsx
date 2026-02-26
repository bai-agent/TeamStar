import { players } from '@/lib/mock-data'
import PlayerProfileClient from './client'

export function generateStaticParams() {
  return players.map((p) => ({ id: String(p.id) }))
}

export default async function PlayerProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <PlayerProfileClient id={id} />
}
