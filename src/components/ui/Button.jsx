import { cn } from '../../utils/util'
import { cva } from 'class-variance-authority'

export default function Button({ children, variant = 'primary', size = 'md', ...props }) {
  const baseClases = 'brutalism brutalism-effect bg-amber-flame font-bold text-2xl rounded-lg px-2 py-1 w-full'

  const buttonVariants = cva(baseClases, {
    variants: {
      variant: {
        primary: '',
        outline: '',
      },
      size: {
        sm: '',
        md: '',
        lg: '',
      },
    },
    compoundVariants: [],
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  })

  return (
    <button className={cn(buttonVariants(variant, size))} {...props}>
      {children}
    </button>
  )
}
