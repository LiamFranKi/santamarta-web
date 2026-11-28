import type { Metadata } from 'next'
import PremiumLevel from '@/components/santa-premium/PremiumLevel'

export const metadata: Metadata = {
  title: 'Primaria · Santa Marta School',
  description: 'Educación primaria bilingüe en Santa Marta School, Comas.',
}

export default function PrimariaPage() {
  return <PremiumLevel level="primaria" />
}
