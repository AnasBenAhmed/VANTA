export const useQuickView = () => {
  const slug = useState<string | null>('vanta:quickview', () => null)
  return {
    slug,
    open: (s: string) => (slug.value = s),
    close: () => (slug.value = null),
  }
}
