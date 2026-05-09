export type ButtonVariant = 'default' | 'primary' | 'ghost' | 'cta'
export type ButtonSize    = 'sm' | 'md' | 'lg'

export interface ButtonProps {
  label:     string
  variant?:  ButtonVariant
  size?:     ButtonSize
  href?:     string
  type?:     'button' | 'submit' | 'reset'
  disabled?: boolean
}

export const buttonDefaults: Required<Omit<ButtonProps, 'label' | 'href'>> = {
  variant:  'default',
  size:     'md',
  type:     'button',
  disabled: false,
}