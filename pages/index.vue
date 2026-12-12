<script setup lang="ts">
import {
  PhArrowRight,
  PhCarProfile,
  PhTelegramLogo,
  PhFileText,
  PhCurrencyDollar,
  PhShieldCheck,
  PhCaretDown,
  PhMagnifyingGlass,
} from '@phosphor-icons/vue'
import type { VehicleCategory } from '~/composables/useFleet'

const { t } = useLocale()
const { vehicles } = useFleet()
const { refreshReveal } = useReveal()

type FilterOption = 'all' | VehicleCategory
const selectedCategory = ref<FilterOption>('all')
const searchQuery = ref('')
const openFaqIndex = ref<number | null>(0)

const filterTabs = computed<Array<{ id: FilterOption; label: string; count: number }>>(() => [
  { id: 'all', label: t.value.catalog.filters.all, count: vehicles.value.length },
  {
    id: 'sedan',
    label: t.value.catalog.filters.sedan,
    count: vehicles.value.filter((v) => v.category === 'sedan').length,
  },
  {
    id: 'hatchback',
    label: t.value.catalog.filters.hatchback,
    count: vehicles.value.filter((v) => v.category === 'hatchback').length,
  },
  {
    id: 'suv',
    label: t.value.catalog.filters.suv,
    count: vehicles.value.filter((v) => v.category === 'suv').length,
  },
  {
    id: 'pickup',
    label: t.value.catalog.filters.pickup,
    count: vehicles.value.filter((v) => v.category === 'pickup').length,
  },
  {
    id: 'mpv',
    label: t.value.catalog.filters.mpv,
    count: vehicles.value.filter((v) => v.category === 'mpv').length,
  },
])

const filteredVehicles = computed(() => {
  const query = searchQuery.value.trim().toLocaleLowerCase()
  return vehicles.value.filter((vehicle) => {
    if (selectedCategory.value !== 'all' && vehicle.category !== selectedCategory.value) return false
    if (!query) return true

    const searchableFields = [
      ...Object.values(vehicle.name),
      vehicle.plate,
      vehicle.slug,
      t.value.catalog.filters[vehicle.category],
    ]
    return searchableFields.some((value) => value.toLocaleLowerCase().includes(query))
  })
})

watch(selectedCategory, () => {
  nextTick(() => refreshReveal())
})

const toggleFaq = (idx: number) => {
  openFaqIndex.value = openFaqIndex.value === idx ? null : idx
}

const stepIcons = [PhCarProfile, PhTelegramLogo, PhFileText]
</script>

<template>
  <div>
    <!-- SECTION 1: Asymmetric Split Hero (Max 4 text elements, fits initial viewport, top padding <= pt-24) -->
    <section class="pt-10 md:pt-16 pb-14 md:pb-20 border-b border-zinc-200/80 dark:border-zinc-800/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <!-- Left Copy Column -->
          <div class="lg:col-span-6 space-y-6">
            <p class="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700 dark:text-brand-400">
              {{ t.hero.eyebrow }}
            </p>
            <h1 class="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.08]">
              {{ t.hero.headline }}
            </h1>
            <p class="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-[54ch]">
              {{ t.hero.subtext }}
            </p>
            <div class="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#cars"
                class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold transition-all active:scale-[0.98] whitespace-nowrap shadow-sm shadow-brand-900/15"
              >
                <span>{{ t.hero.primaryCta }}</span>
                <PhArrowRight :size="17" weight="bold" />
              </a>
              <NuxtLink
                to="/terms"
                class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-brand-600 dark:hover:border-brand-500 text-zinc-900 dark:text-zinc-100 text-sm font-semibold transition-all active:scale-[0.98] whitespace-nowrap"
              >
                <span>{{ t.hero.secondaryCta }}</span>
              </NuxtLink>
            </div>
          </div>

          <!-- Supplied fleet background image -->
          <div class="lg:col-span-6">
            <div class="rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 shadow-xl shadow-slate-900/5 aspect-[16/10]">
              <img
                src="/images/clc-background.jpeg"
                alt="CLC Auto Car Rental fleet and showroom"
                width="1280"
                height="720"
                fetchpriority="high"
                class="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 2: Vehicle Catalog with Category Filter -->
    <section id="cars" class="py-16 md:py-24 scroll-mt-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <!-- Stacked Header (no eyebrow, no split-header floater) -->
        <div class="space-y-3 max-w-[65ch]">
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            {{ t.catalog.heading }}
          </h2>
          <p class="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {{ t.catalog.subheading }}
          </p>
        </div>

        <div class="relative max-w-xl">
          <label for="vehicle-search" class="sr-only">
            {{ t.catalog.searchLabel }}
          </label>
          <PhMagnifyingGlass
            :size="18"
            class="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none"
          />
          <input
            id="vehicle-search"
            v-model="searchQuery"
            type="search"
            :aria-label="t.catalog.searchLabel"
            :placeholder="t.catalog.searchPlaceholder"
            class="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 py-3 pl-11 pr-4 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-brand-600"
          />
        </div>

        <!-- Category Filter Bar -->
        <div
          role="tablist"
          aria-label="Filter vehicles by category"
          class="flex items-center gap-2 overflow-x-auto pb-2"
        >
          <button
            v-for="tab in filterTabs"
            :key="tab.id"
            type="button"
            role="tab"
            :aria-selected="selectedCategory === tab.id"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap active:scale-[0.98]"
            :class="
              selectedCategory === tab.id
                ? 'bg-brand-700 text-white shadow-sm'
                : 'bg-white dark:bg-zinc-900 border border-zinc-300/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-brand-600/60'
            "
            @click="selectedCategory = tab.id"
          >
            <span>{{ tab.label }}</span>
            <span
              class="px-1.5 py-0.5 rounded-md font-mono text-xs"
              :class="
                selectedCategory === tab.id
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
              "
            >
              {{ tab.count }}
            </span>
          </button>
        </div>

        <!-- Vehicle Grid -->
        <div
          v-if="filteredVehicles.length > 0"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <CarCard
            v-for="car in filteredVehicles"
            :key="car.slug"
            :car="car"
            class="reveal-item"
          />
        </div>

        <!-- Empty State -->
        <div
          v-else
          class="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-12 text-center space-y-4"
        >
          <p class="text-base font-medium text-zinc-700 dark:text-zinc-300">
            {{ t.catalog.emptyTitle }}
          </p>
          <button
            type="button"
            class="px-4 py-2 rounded-xl bg-brand-700 text-white text-sm font-semibold"
            @click="selectedCategory = 'all'; searchQuery = ''"
          >
            {{ t.catalog.emptyReset }}
          </button>
        </div>
      </div>
    </section>

    <!-- SECTION 3: How to Rent (Unified Architectural Horizontal Ledger - NOT 3 floating cards) -->
    <section class="py-16 md:py-20 bg-white dark:bg-zinc-900/50 border-y border-zinc-200/80 dark:border-zinc-800/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div class="space-y-3 max-w-[65ch]">
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            {{ t.howToRent.heading }}
          </h2>
          <p class="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {{ t.howToRent.subheading }}
          </p>
        </div>

        <div class="reveal-item rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-zinc-200 dark:divide-zinc-800">
          <div
            v-for="(item, index) in t.howToRent.steps"
            :key="item.title"
            class="p-6 sm:p-8 space-y-4"
          >
            <div class="w-11 h-11 rounded-xl bg-brand-700/10 dark:bg-brand-500/15 text-brand-700 dark:text-brand-400 flex items-center justify-center">
              <component :is="stepIcons[index]" :size="22" weight="duotone" />
            </div>
            <h3 class="text-lg font-bold text-zinc-900 dark:text-zinc-50">
              {{ item.title }}
            </h3>
            <p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {{ item.body }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 4: Transparent Rental Conditions (4-Cell Asymmetric Bento Grid with Background Diversity) -->
    <section class="py-16 md:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div class="space-y-3 max-w-[65ch]">
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            {{ t.conditionsBento.heading }}
          </h2>
          <p class="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {{ t.conditionsBento.subheading }}
          </p>
        </div>

        <!-- 4 items -> exact 4 bento cells -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-5">
          <!-- Cell 1 (7 cols): High-contrast Brand Cobalt Surface -->
          <div class="reveal-item md:col-span-7 rounded-2xl bg-brand-700 text-white p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div class="space-y-3">
              <div class="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
                <PhCurrencyDollar :size="24" weight="bold" />
              </div>
              <h3 class="text-2xl font-bold tracking-tight">
                {{ t.conditionsBento.paymentTitle }}
              </h3>
              <p class="text-sm sm:text-base text-blue-100 leading-relaxed max-w-[52ch]">
                {{ t.conditionsBento.paymentBody }}
              </p>
            </div>
            <div class="p-4 rounded-xl bg-brand-800/90 border border-white/15 font-mono text-sm text-white">
              {{ t.conditionsBento.paymentHighlight }}
            </div>
          </div>

          <!-- Cell 2 (5 cols): Tinted Slate Surface -->
          <div class="reveal-item md:col-span-5 rounded-2xl bg-slate-200/70 dark:bg-zinc-900 border border-zinc-300/70 dark:border-zinc-800 p-7 sm:p-8 flex flex-col justify-between gap-5">
            <div class="space-y-3">
              <div class="w-11 h-11 rounded-xl bg-white dark:bg-zinc-800 text-brand-700 dark:text-brand-400 flex items-center justify-center shadow-sm">
                <PhFileText :size="22" weight="duotone" />
              </div>
              <h3 class="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                {{ t.conditionsBento.contractTitle }}
              </h3>
              <p class="text-sm text-zinc-700 dark:text-zinc-400 leading-relaxed">
                {{ t.conditionsBento.contractBody }}
              </p>
            </div>
            <div>
              <NuxtLink
                to="/terms"
                class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 dark:text-brand-400 hover:underline"
              >
                <span>{{ t.conditionsBento.readFullTerms }}</span>
                <PhArrowRight :size="15" weight="bold" />
              </NuxtLink>
            </div>
          </div>

          <!-- Cell 3 (5 cols): GPS Fleet Security -->
          <div class="reveal-item md:col-span-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-7 sm:p-8 space-y-3">
            <div class="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-400 flex items-center justify-center">
              <PhShieldCheck :size="23" weight="duotone" />
            </div>
            <h3 class="text-xl font-bold text-zinc-900 dark:text-zinc-50">
              {{ t.conditionsBento.gpsTitle }}
            </h3>
            <p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {{ t.conditionsBento.gpsBody }}
            </p>
          </div>

          <!-- Cell 4 (7 cols): Photographic + Copy Split Bento Tile -->
          <div class="reveal-item md:col-span-7 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden grid grid-cols-1 sm:grid-cols-12">
            <div class="sm:col-span-5 aspect-[16/10] sm:aspect-auto bg-zinc-100 dark:bg-zinc-800">
              <img
                src="/images/toyota-prius.jpg"
                alt="Toyota Prius ready for pickup and return inspection"
                loading="lazy"
                width="600"
                height="420"
                class="w-full h-full object-cover"
              />
            </div>
            <div class="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4">
              <div class="space-y-2.5">
                <h3 class="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                  {{ t.conditionsBento.returnTitle }}
                </h3>
                <p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {{ t.conditionsBento.returnBody }}
                </p>
              </div>
              <div>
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
        </div>
      </div>
    </section>

    <!-- SECTION 5: Common Questions (Interactive Disclosure Accordion) -->
    <section id="faq" class="py-16 md:py-24 bg-white dark:bg-zinc-900/40 border-t border-zinc-200/80 dark:border-zinc-800/80 scroll-mt-16">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div class="space-y-3">
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            {{ t.faq.heading }}
          </h2>
          <p class="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {{ t.faq.subheading }}
          </p>
        </div>

        <div class="space-y-3">
          <div
            v-for="(item, idx) in t.faq.items"
            :key="item.q"
            class="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 overflow-hidden"
          >
            <button
              type="button"
              :aria-expanded="openFaqIndex === idx"
              class="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-zinc-900 dark:text-zinc-100 hover:text-brand-700 dark:hover:text-brand-400 transition-colors"
              @click="toggleFaq(idx)"
            >
              <span class="text-base">{{ item.q }}</span>
              <PhCaretDown
                :size="18"
                weight="bold"
                class="shrink-0 transition-transform duration-200"
                :class="openFaqIndex === idx ? 'rotate-180 text-brand-700 dark:text-brand-400' : 'text-zinc-500'"
              />
            </button>
            <div
              v-if="openFaqIndex === idx"
              class="px-6 pb-5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed"
            >
              {{ item.a }}
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
