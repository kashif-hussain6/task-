// Utility function for conditional class names (similar to clsx or classnames)
// Useful for combining Tailwind classes conditionally

type ClassValue = string | number | boolean | undefined | null

export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(' ')
}

