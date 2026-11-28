import type { Metadata } from 'next'
import PremiumLevel from '@/components/santa-premium/PremiumLevel'

export const metadata: Metadata = {
  title: 'Inicial · Santa Marta School',
  description: 'Educación inicial bilingüe en Santa Marta School, Comas.',
}

export default function InicialPage() {
  return <PremiumLevel level="inicial" />
}
