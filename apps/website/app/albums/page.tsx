import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { AlbumSlider } from '@/components/album-slider'

export const metadata: Metadata = {
  title: 'Albums',
}

// eslint-disable-next-line ts/naming-convention
export default function Albums(): ReactNode {
  return <AlbumSlider />
}
