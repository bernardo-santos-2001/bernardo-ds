export type ChipVariant = 'default' | 'accent'
export type ChipSize    = 'sm' | 'md' | 'lg'

export interface ChipProps {
  label:    string
  variant?: ChipVariant
  size?:    ChipSize
}

export const chipDefaults: Required<Omit<ChipProps, 'label'>> = {
  variant: 'default',
  size:    'md',
}