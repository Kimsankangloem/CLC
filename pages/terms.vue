<script setup lang="ts">
import {
  PhCurrencyDollar,
  PhIdentificationCard,
  PhFileText,
  PhKeyReturn,
  PhTelegramLogo,
  PhArrowRight,
  PhCheck,
} from '@phosphor-icons/vue'

const { t } = useLocale()
useReveal()

useHead(() => ({
  title: `${t.value.termsPage.heading} | CLC Auto`,
}))
</script>

<template>
  <div class="py-12 md:py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <!-- Page Header -->
      <div class="max-w-[65ch] space-y-3">
        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.1]">
          {{ t.termsPage.heading }}
        </h1>
        <p class="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {{ t.termsPage.subheading }}
        </p>
      </div>

      <!-- 2x2 Policy Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Payment Rules -->
        <section class="reveal-item rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-7 sm:p-8 space-y-5">
          <div class="flex items-center gap-3">
            <span class="w-11 h-11 rounded-xl bg-brand-700 text-white flex items-center justify-center shrink-0">
              <PhCurrencyDollar :size="22" weight="bold" />
            </span>
            <h2 class="text-xl font-bold text-zinc-900 dark:text-zinc-50">
              {{ t.termsPage.paymentHeading }}
            </h2>
          </div>
          <ul class="space-y-3">
            <li
              v-for="line in t.termsPage.paymentItems"
              :key="line"
              class="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
            >
              <PhCheck :size="17" weight="bold" class="text-brand-700 dark:text-brand-400 shrink-0 mt-0.5" />
              <span>{{ line }}</span>
            </li>
          </ul>
        </section>

        <!-- Required Documents -->
        <section class="reveal-item rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-7 sm:p-8 space-y-5">
          <div class="flex items-center gap-3">
            <span class="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-400 flex items-center justify-center shrink-0">
              <PhIdentificationCard :size="22" weight="duotone" />
            </span>
            <h2 class="text-xl font-bold text-zinc-900 dark:text-zinc-50">
              {{ t.termsPage.documentsHeading }}
            </h2>
          </div>
          <ul class="space-y-3">
            <li
              v-for="line in t.termsPage.documentsItems"
              :key="line"
              class="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
            >
              <PhCheck :size="17" weight="bold" class="text-brand-700 dark:text-brand-400 shrink-0 mt-0.5" />
              <span>{{ line }}</span>
            </li>
          </ul>
        </section>

        <!-- Contract & GPS -->
        <section class="reveal-item rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-7 sm:p-8 space-y-5">
          <div class="flex items-center gap-3">
            <span class="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-400 flex items-center justify-center shrink-0">
              <PhFileText :size="22" weight="duotone" />
            </span>
            <h2 class="text-xl font-bold text-zinc-900 dark:text-zinc-50">
              {{ t.termsPage.contractHeading }}
            </h2>
          </div>
          <ul class="space-y-3">
            <li
              v-for="line in t.termsPage.contractItems"
              :key="line"
              class="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
            >
              <PhCheck :size="17" weight="bold" class="text-brand-700 dark:text-brand-400 shrink-0 mt-0.5" />
              <span>{{ line }}</span>
            </li>
          </ul>
        </section>

        <!-- Return Instructions -->
        <section class="reveal-item rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-7 sm:p-8 space-y-5">
          <div class="flex items-center gap-3">
            <span class="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-400 flex items-center justify-center shrink-0">
              <PhKeyReturn :size="22" weight="duotone" />
            </span>
            <h2 class="text-xl font-bold text-zinc-900 dark:text-zinc-50">
              {{ t.termsPage.returnHeading }}
            </h2>
          </div>
          <ul class="space-y-3">
            <li
              v-for="line in t.termsPage.returnItems"
              :key="line"
              class="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
            >
              <PhCheck :size="17" weight="bold" class="text-brand-700 dark:text-brand-400 shrink-0 mt-0.5" />
              <span>{{ line }}</span>
            </li>
          </ul>
        </section>
      </div>

      <!-- Bottom Callout -->
      <div class="rounded-2xl bg-brand-700 text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div class="space-y-1.5">
          <h2 class="text-2xl font-bold tracking-tight">
            {{ t.termsPage.ctaHeading }}
          </h2>
          <p class="text-sm sm:text-base text-blue-100">
            {{ t.termsPage.ctaSub }}
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <NuxtLink
            to="/#cars"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-brand-800 hover:bg-blue-50 text-sm font-semibold transition-all active:scale-[0.98] whitespace-nowrap"
          >
            <span>{{ t.hero.primaryCta }}</span>
            <PhArrowRight :size="16" weight="bold" />
          </NuxtLink>
          <a
            href="https://t.me/CLCAutoRental"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-800 hover:bg-brand-900 border border-white/20 text-white text-sm font-semibold transition-all active:scale-[0.98] whitespace-nowrap"
          >
            <PhTelegramLogo :size="17" weight="fill" />
            <span>{{ t.nav.telegramCta }}</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
