<script setup lang="ts">
import { PhTelegramLogo, PhPhone, PhMapPin, PhClock } from '@phosphor-icons/vue'

const { t } = useLocale()
</script>

<template>
  <footer class="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-10">
        <!-- Brand & Office -->
        <div class="md:col-span-5 space-y-4">
          <div>
            <img
              src="/images/clc-logo.jpg"
              alt="CLC Auto Car Rental"
              class="h-12 w-28 rounded-lg bg-zinc-950 object-contain shadow-sm"
            />
          </div>
          <p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-[46ch]">
            {{ t.footer.summary }}
          </p>
          <div class="space-y-2 pt-1 text-sm text-zinc-600 dark:text-zinc-400">
            <p class="flex items-center gap-2">
              <PhMapPin :size="16" class="text-brand-700 dark:text-brand-400 shrink-0" />
              <span>{{ t.footer.address }}</span>
            </p>
            <p class="flex items-center gap-2">
              <PhClock :size="16" class="text-brand-700 dark:text-brand-400 shrink-0" />
              <span>{{ t.footer.hours }}</span>
            </p>
          </div>
        </div>

        <!-- Links -->
        <div class="md:col-span-3 space-y-3">
          <h2 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {{ t.footer.linksHeading }}
          </h2>
          <ul class="space-y-2.5 text-sm">
            <li>
              <NuxtLink
                to="/#cars"
                class="text-zinc-600 hover:text-brand-700 dark:text-zinc-400 dark:hover:text-brand-400 transition-colors"
              >
                {{ t.nav.cars }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/terms"
                class="text-zinc-600 hover:text-brand-700 dark:text-zinc-400 dark:hover:text-brand-400 transition-colors"
              >
                {{ t.nav.terms }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/#faq"
                class="text-zinc-600 hover:text-brand-700 dark:text-zinc-400 dark:hover:text-brand-400 transition-colors"
              >
                {{ t.nav.faq }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/staff"
                class="text-zinc-600 hover:text-brand-700 dark:text-zinc-400 dark:hover:text-brand-400 transition-colors"
              >
                {{ t.nav.staff }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Direct Contact -->
        <div class="md:col-span-4 space-y-3">
          <h2 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {{ t.footer.contactHeading }}
          </h2>
          <div class="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
            <p class="flex items-center gap-2">
              <PhTelegramLogo :size="17" class="text-brand-700 dark:text-brand-400 shrink-0" />
              <span>{{ t.footer.telegramHandle }}</span>
            </p>
            <p class="flex items-center gap-2">
              <PhPhone :size="17" class="text-brand-700 dark:text-brand-400 shrink-0" />
              <span>{{ t.footer.phoneLabel }}</span>
            </p>
          </div>
          <div class="pt-2">
            <a
              href="https://t.me/CLCAutoRental"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold transition-all active:scale-[0.98] whitespace-nowrap"
            >
              <PhTelegramLogo :size="17" weight="fill" />
              <span>{{ t.nav.telegramCta }}</span>
            </a>
          </div>
        </div>
      </div>

      <div class="mt-10 pt-6 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
        <p>{{ t.footer.rights }}</p>
      </div>
    </div>
  </footer>
</template>
