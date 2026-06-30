// VANTA's Pinia stores lean on Nuxt's auto-imports, so they never explicitly
// import `ref`, `computed`, or `defineStore`. When we run those stores outside
// of Nuxt (here, under Vitest) we expose the same handful of helpers as globals
// before any store module is evaluated — that's all the stores actually need.
import { computed, reactive, ref, toRef, toRefs, watch } from 'vue'
import { defineStore } from 'pinia'

Object.assign(globalThis, { computed, reactive, ref, toRef, toRefs, watch, defineStore })
