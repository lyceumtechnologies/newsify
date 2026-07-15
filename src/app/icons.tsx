/* ============ newsify — line icons (24x24, stroke 1.8, round) ============ */
import type { SVGProps } from 'react'
import type { IconName } from './types'

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'stroke'> {
  size?: number
  stroke?: number
}

type IconComponent = (props: IconProps) => React.JSX.Element

function mkIcon(paths: string[], fill = false): IconComponent {
  return function Ic({ size = 22, stroke = 1.8, ...p }: IconProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={fill ? 'currentColor' : 'none'}
        stroke={fill ? 'none' : 'currentColor'}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...p}
      >
        {paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </svg>
    )
  }
}

export const Icon: Record<IconName, IconComponent> = {
  Home: mkIcon(['M3 10.5 12 4l9 6.5', 'M5 9.5V20h14V9.5', 'M9.5 20v-5h5v5']),
  Compass: mkIcon(['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'm15.5 8.5-2 5-5 2 2-5 5-2Z']),
  Bolt: mkIcon(['M13 2 4 14h7l-1 8 9-12h-7l1-8Z']),
  Bookmark: mkIcon(['M6 4h12v17l-6-4-6 4V4Z']),
  BookmarkF: mkIcon(['M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z'], true),
  Search: mkIcon(['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z', 'm21 21-4.3-4.3']),
  Bell: mkIcon(['M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9', 'M13.7 21a2 2 0 0 1-3.4 0']),
  Sun: mkIcon(['M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z', 'M12 1v2', 'M12 21v2', 'M4.2 4.2l1.4 1.4', 'M18.4 18.4l1.4 1.4', 'M1 12h2', 'M21 12h2', 'M4.2 19.8l1.4-1.4', 'M18.4 5.6l1.4-1.4']),
  Moon: mkIcon(['M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z']),
  Heart: mkIcon(['M12 20.3 4.2 12.5a4.6 4.6 0 0 1 6.5-6.5l1.3 1.3 1.3-1.3a4.6 4.6 0 0 1 6.5 6.5L12 20.3Z']),
  HeartF: mkIcon(['M12 20.3 4.2 12.5a4.6 4.6 0 0 1 6.5-6.5l1.3 1.3 1.3-1.3a4.6 4.6 0 0 1 6.5 6.5L12 20.3Z'], true),
  Share: mkIcon(['M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 'M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 'M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 'm8.6 13.5 6.8 4', 'm15.4 6.5-6.8 4']),
  Clock: mkIcon(['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 7v5l3 2']),
  ChevR: mkIcon(['m9 5 7 7-7 7']),
  ChevL: mkIcon(['m15 5-7 7 7 7']),
  ArrowL: mkIcon(['M19 12H5', 'm12 19-7-7 7-7']),
  Close: mkIcon(['M18 6 6 18', 'M6 6l12 12']),
  Globe: mkIcon(['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M2 12h20', 'M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z']),
  Pin: mkIcon(['M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z', 'M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z']),
  Skip: mkIcon(['M18 6 6 18', 'M6 6l12 12']),
  Plus: mkIcon(['M12 5v14', 'M5 12h14']),
  Cmd: mkIcon(['M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6Z']),
  Listen: mkIcon(['M11 5 6 9H3v6h3l5 4V5Z', 'M15.5 8.5a5 5 0 0 1 0 7', 'M18.5 5.5a9 9 0 0 1 0 13']),
  Fire: mkIcon(['M12 22c4 0 7-2.8 7-7 0-3-2-5-3-7-.5 1.5-1.5 2-2.5 2 .5-2.5-1-5-3.5-7 .5 4-3 5-3 9 0 4.2 3 10 8 10Z']),
  Eye: mkIcon(['M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z']),
  Check: mkIcon(['M20 6 9 17l-5-5']),
  User: mkIcon(['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z', 'M4 21a8 8 0 0 1 16 0']),
  Settings: mkIcon(['M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 'M19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.5-2-3.4-2.3 1a7.6 7.6 0 0 0-2.6-1.5L14 2h-4l-.5 2.6A7.6 7.6 0 0 0 6.9 6L4.6 5l-2 3.4 2 1.5a7.6 7.6 0 0 0 0 3l-2 1.5 2 3.4 2.3-1a7.6 7.6 0 0 0 2.6 1.5L10 22h4l.5-2.6a7.6 7.6 0 0 0 2.6-1.5l2.3 1 2-3.4-2-1.5Z']),
  Sparkle: mkIcon(['M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z', 'M19 15l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z']),
}

export type { IconProps }
