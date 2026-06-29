// v-reveal — fades elements up as they scroll into view (client-only behaviour;
// registered universally so SSR/prerender doesn't warn about a missing directive).
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    mounted(el: HTMLElement, binding) {
      el.classList.add('reveal-init')
      if (binding.value?.delay) el.style.animationDelay = `${binding.value.delay}ms`
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              el.classList.add('reveal-in')
              io.disconnect()
            }
          }
        },
        { threshold: 0.1, rootMargin: '0px 0px -8% 0px' },
      )
      io.observe(el)
    },
  })
})
