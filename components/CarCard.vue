<script setup lang="ts">
import { PhUsers, PhGasPump, PhGearSix, PhArrowRight } from '@phosphor-icons/vue'
import type { VehicleItem } from '~/composables/useFleet'

const props = defineProps<{
  car: VehicleItem
}>()

const { locale, t } = useLocale()
const { getActiveRentalForCar } = useFleet()

const activeRental = computed(() => getActiveRentalForCar(props.car.slug))
</script>

<template>
  <article
    class="group rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden flex flex-col transition-all duration-300 hover:border-brand-600/60 dark:hover:border-brand-500/60 hover:shadow-lg hover:shadow-brand-900/5"
  >
    <!-- Vehicle Photo (strictly zero overlaid pills/labels per pre-flight rule) -->
    <NuxtLink
      :to="`/cars/${car.slug}`"
      class="block aspect-[16/10] bg-zinc-100 dark:bg-zinc-800 overflow-hidden"
    >
      <img
        :src="car.image"
        :alt="car.name[locale]"
        loading="lazy"
        width="800"
        height="500"
        class="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </NuxtLink>

    <!-- Body -->
    <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
      <div class="space-y-3">
        <!-- Category & Live Return Availability Row (outside image) -->
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <span class="px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-zinc-800 text-xs font-semibold uppercase tracking-wide text-zinc-700 dark:text-zinc-300">
            {{ car.category }} · {{ car.year }}
          </span>

          <span
            v-if="!activeRental"
            class="px-2.5 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/70 text-xs font-medium text-emerald-800 dark:text-emerald-300"
          >
            {{ t.catalog.availableNow }}
          </span>
          <span
            v-else
            class="px-2.5 py-0.5 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/70 text-xs font-medium text-amber-800 dark:text-amber-300 font-mono"
          >
            {{ t.catalog.nextAvailable }}: {{ activeRental.returnDate }}
          </span>
        </div>

        <div>
          <h3 class="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 group-hover:text-brand-700 dark:group-hover:text-brand-400 transition-colors">
            <NuxtLink :to="`/cars/${car.slug}`">
              {{ car.name[locale] }}
            </NuxtLink>
          </h3>
          <p class="mt-1 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
            {{ car.tagline[locale] }}
          </p>
        </div>

        <!-- Quick Specs Strip -->
        <div class="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
          <span class="inline-flex items-center gap-1.5">
            <PhUsers :size="15" class="text-brand-700 dark:text-brand-400" />
            <span>{{ car.seats }} {{ t.catalog.seats }}</span>
          </span>
          <span class="inline-flex items-center gap-1.5">
            <PhGearSix :size="15" class="text-brand-700 dark:text-brand-400" />
            <span>{{ car.transmission[locale] }}</span>
          </span>
          <span class="inline-flex items-center gap-1.5">
            <PhGasPump :size="15" class="text-brand-700 dark:text-brand-400" />
            <span>{{ car.fuel[locale] }}</span>
          </span>
        </div>
      </div>

      <!-- Published Pricing & CTA -->
      <div class="pt-4 border-t border-zinc-200/80 dark:border-zinc-800 space-y-4">
        <div class="grid gap-3" :class="{ 'grid-cols-2': car.dailyRate !== null }">
          <div v-if="car.dailyRate !== null" class="p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-950/70 border border-zinc-200/70 dark:border-zinc-800">
            <span class="block font-mono text-xl font-bold text-zinc-900 dark:text-zinc-50">
              ${{ car.dailyRate }}
              <span class="font-sans text-xs font-normal text-zinc-600 dark:text-zinc-400">{{ t.catalog.perDay }}</span>
            </span>
          </div>
          <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-950/70 border border-zinc-200/70 dark:border-zinc-800 flex items-center">
            <span v-if="car.monthlyRate" class="block font-mono text-xl font-bold text-brand-700 dark:text-brand-400">
              ${{ car.monthlyRate }}
              <span class="font-sans text-xs font-normal text-zinc-600 dark:text-zinc-400">{{ t.catalog.perMonth }}</span>
            </span>
            <span v-else class="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {{ t.catalog.dailyOnly }}
            </span>
          </div>
        </div>

        <NuxtLink
          :to="`/cars/${car.slug}`"
          class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-brand-700 dark:bg-zinc-100 dark:hover:bg-brand-500 text-white dark:text-zinc-950 dark:hover:text-white text-sm font-semibold transition-all active:scale-[0.98] whitespace-nowrap"
        >
          <span>{{ t.catalog.viewDetails }}</span>
          <PhArrowRight :size="16" weight="bold" />
        </NuxtLink>
      </div>
    </div>
  </article>
</template>
