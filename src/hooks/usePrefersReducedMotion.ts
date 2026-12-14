import { useEffect, useState } from 'react'

export function usePrefersReducedMotion(): boolean {
  // Read the real preference synchronously on first render — defaulting to
  // false and correcting it in an effect caused motion components to mount
  // mid-animation and then have their animate/initial props yanked away,
  // freezing content invisible for reduced-motion users.
  const [reduced, setReduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)')
    const listener = (e: MediaQueryListEvent) => setReduced(e.matches)
    mql.addEventListener('change', listener)
    return () => mql.removeEventListener('change', listener)
  }, [])

  return reduced
}
