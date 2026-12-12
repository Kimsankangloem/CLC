<script setup lang="ts">
import {
  PhSun,
  PhMoon,
  PhTelegramLogo,
  PhList,
  PhX,
} from '@phosphor-icons/vue'
import type { LocaleCode } from '~/composables/useLocale'

const { locale, t, setLocale } = useLocale()
const { isDark, toggleTheme } = useTheme()
const route = useRoute()

const mobileMenuOpen = ref(false)

watch(
  () => route.fullPath,
  () => {
    mobileMenuOpen.value = false
  }
)

const languages: Array<{ code: LocaleCode; label: string }> = [
  { code: 'km', label: 'ខ្មែរ' },
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
]
</script>

<template>
  <header class="sticky top-0 z-40 h-[72px] border-b border-zinc-200/80 dark:border-zinc-800/80 bg-slate-50/90 dark:bg-zinc-950/90 backdrop-blur-md">
    <div class="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      <!-- Brand Logo -->
      <NuxtLink
        to="/"
        class="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 rounded-xl"
      >
        <img
          src="/images/clc-logo.jpg"
          alt="CLC Auto Car Rental"
          class="h-12 w-28 rounded-lg bg-zinc-950 object-contain shadow-sm"
        />
        <div class="leading-tight">
          <span class="block text-[11px] text-zinc-600 dark:text-zinc-400">
            {{ t.brandTag }}
          </span>
        </div>
      </NuxtLink>

      <!-- Desktop Single-Line Navigation -->
      <nav aria-label="Main navigation" class="hidden lg:flex items-center gap-6">
        <NuxtLink
          to="/#cars"
          class="text-sm font-medium text-zinc-700 hover:text-brand-700 dark:text-zinc-300 dark:hover:text-brand-400 transition-colors whitespace-nowrap"
        >
          {{ t.nav.cars }}
        </NuxtLink>
        <NuxtLink
          to="/terms"
          class="text-sm font-medium text-zinc-700 hover:text-brand-700 dark:text-zinc-300 dark:hover:text-brand-400 transition-colors whitespace-nowrap"
          active-class="!text-brand-700 dark:!text-brand-400 font-semibold"
        >
          {{ t.nav.terms }}
        </NuxtLink>
        <NuxtLink
          to="/#faq"
          class="text-sm font-medium text-zinc-700 hover:text-brand-700 dark:text-zinc-300 dark:hover:text-brand-400 transition-colors whitespace-nowrap"
        >
          {{ t.nav.faq }}
        </NuxtLink>
        <NuxtLink
          to="/staff"
          class="text-sm font-medium text-zinc-700 hover:text-brand-700 dark:text-zinc-300 dark:hover:text-brand-400 transition-colors whitespace-nowrap"
          active-class="!text-brand-700 dark:!text-brand-400 font-semibold"
        >
          {{ t.nav.staff }}
        </NuxtLink>
      </nav>

      <!-- Right Actions: Language Switcher, Theme Toggle, Telegram CTA -->
      <div class="hidden lg:flex items-center gap-2.5 shrink-0">
        <div
          role="group"
          aria-label="Language selector"
          class="inline-flex items-center p-1 rounded-xl bg-zinc-200/75 dark:bg-zinc-900 border border-zinc-300/60 dark:border-zinc-800"
        >
          <button
            v-for="lang in languages"
            :key="lang.code"
            type="button"
            :aria-pressed="locale === lang.code"
            class="px-2.5 py-1 text-xs font-semibold rounded-lg transition-all whitespace-nowrap"
            :class="
              locale === lang.code
                ? 'bg-white dark:bg-zinc-800 text-brand-700 dark:text-brand-400 shadow-sm'
                : 'text-zinc-700 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            "
            @click="setLocale(lang.code)"
          >
            {{ lang.label }}
          </button>
        </div>

        <button
          type="button"
          :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
          class="w-9 h-9 rounded-xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-brand-600 dark:hover:border-brand-500 flex items-center justify-center transition-colors active:scale-[0.98]"
          @click="toggleTheme"
        >
          <PhSun v-if="isDark" :size="18" />
          <PhMoon v-else :size="18" />
        </button>

        <a
          href="https://t.me/CLCAutoRental"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold transition-all active:scale-[0.98] whitespace-nowrap shadow-sm shadow-brand-900/10"
        >
          <PhTelegramLogo :size="17" weight="fill" />
          <span>{{ t.nav.telegramCta }}</span>
        </a>
      </div>

      <!-- Mobile Controls -->
      <div class="flex lg:hidden items-center gap-2">
        <div
          role="group"
          aria-label="Mobile language selector"
          class="inline-flex items-center p-0.5 rounded-xl bg-zinc-200/80 dark:bg-zinc-900 border border-zinc-300/60 dark:border-zinc-800"
        >
          <button
            v-for="lang in languages"
            :key="lang.code"
            type="button"
            :aria-pressed="locale === lang.code"
            class="px-2 py-1 text-[11px] font-semibold rounded-lg transition-colors"
            :class="
              locale === lang.code
                ? 'bg-white dark:bg-zinc-800 text-brand-700 dark:text-brand-400 shadow-sm'
                : 'text-zinc-700 dark:text-zinc-400'
            "
            @click="setLocale(lang.code)"
          >
            {{ lang.label }}
          </button>
        </div>

        <button
          type="button"
          :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
          class="w-9 h-9 rounded-xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 flex items-center justify-center"
          @click="toggleTheme"
        >
          <PhSun v-if="isDark" :size="18" />
          <PhMoon v-else :size="18" />
        </button>

        <button
          type="button"
          aria-label="Toggle menu"
          :aria-expanded="mobileMenuOpen"
          class="w-9 h-9 rounded-xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 flex items-center justify-center"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <PhX v-if="mobileMenuOpen" :size="20" />
          <PhList v-else :size="20" />
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Panel -->
    <div
      v-if="mobileMenuOpen"
      class="lg:hidden border-b border-zinc-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 px-4 pt-3 pb-5 space-y-3 shadow-lg"
    >
      <nav class="grid gap-1">
        <NuxtLink
          to="/#cars"
          class="px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-900"
          @click="mobileMenuOpen = false"
        >
          {{ t.nav.cars }}
        </NuxtLink>
        <NuxtLink
          to="/terms"
          class="px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-900"
          @click="mobileMenuOpen = false"
        >
          {{ t.nav.terms }}
        </NuxtLink>
        <NuxtLink
          to="/#faq"
          class="px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-900"
          @click="mobileMenuOpen = false"
        >
          {{ t.nav.faq }}
        </NuxtLink>
        <NuxtLink
          to="/staff"
          class="px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-900"
          @click="mobileMenuOpen = false"
        >
          {{ t.nav.staff }}
        </NuxtLink>
      </nav>
      <a
        href="https://t.me/CLCAutoRental"
        target="_blank"
        rel="noopener noreferrer"
        class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold"
      >
        <PhTelegramLogo :size="18" weight="fill" />
        <span>{{ t.nav.telegramCta }}</span>
      </a>
    </div>
  </header>
</template>
