<script setup lang="ts">
import {
  PhArrowLeft,
  PhTelegramLogo,
  PhCheckCircle,
  PhInfo,
  PhEngine,
  PhArmchair,
  PhShieldCheck,
  PhCalendarBlank,
  PhX,
  PhMinus,
  PhPlus,
} from '@phosphor-icons/vue'

const route = useRoute()
const { locale, t } = useLocale()
const { vehicles, getActiveRentalForCar, offsetDateString } = useFleet()

const slug = computed(() => String(route.params.slug || ''))
const car = computed(() => vehicles.value.find((v) => v.slug === slug.value))

if (!car.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Vehicle listing not found',
  })
}

const activeRental = computed(() => (car.value ? getActiveRentalForCar(car.value.slug) : undefined))

// Rental Estimator State
const rentalMode = ref<'day' | 'month'>('day')
const durationCount = ref<number>(3)

const switchMode = (mode: 'day' | 'month') => {
  const rate = mode === 'day' ? car.value?.dailyRate : car.value?.monthlyRate
  if (rate == null) return
  rentalMode.value = mode
  durationCount.value = mode === 'day' ? 3 : 1
}

watch(
  car,
  (vehicle) => {
    if (vehicle?.dailyRate === null) {
      switchMode('month')
    } else if (vehicle?.monthlyRate === null) {
      switchMode('day')
    }
  },
  { immediate: true }
)

const adjustDuration = (delta: number) => {
  const max = rentalMode.value === 'day' ? 29 : 12
  const next = durationCount.value + delta
  if (next >= 1 && next <= max) {
    durationCount.value = next
  }
}

const estimatedTotal = computed(() => {
  const rate = rentalMode.value === 'day' ? car.value?.dailyRate : car.value?.monthlyRate
  return (rate ?? 0) * durationCount.value
})

// Booking Request Modal State
const showRequestModal = ref(false)
const requestSubmitted = ref(false)
const formError = ref('')
const form = reactive({
  name: '',
  phone: '',
  startDate: offsetDateString(1),
  returnDate: car.value.dailyRate === null ? '' : offsetDateString(4),
  notes: '',
})

const openModal = () => {
  if (!form.returnDate && car.value?.dailyRate === null) {
    form.startDate = offsetDateString(1)
    form.returnDate = offsetDateString(1 + durationCount.value * 30)
  }
  formError.value = ''
  requestSubmitted.value = false
  showRequestModal.value = true
}

const submitRequest = () => {
  if (!form.name.trim() || !form.phone.trim()) {
    formError.value = 'Please enter your name and phone or Telegram username.'
    return
  }
  if (!form.startDate || !form.returnDate || form.returnDate < form.startDate) {
    formError.value = 'Return date must be on or after the pickup date.'
    return
  }
  formError.value = ''
  requestSubmitted.value = true
}

const telegramShareUrl = computed(() => {
  if (!car.value) return 'https://t.me/CLCAutoRental'
  const unitLabel =
    rentalMode.value === 'month'
      ? `${durationCount.value} month(s)`
      : `${durationCount.value} day(s)`
  const lines = [
    `Hello CLC Auto, I would like to inquire about renting: ${car.value.name.en} (${car.value.plate})`,
    `Plan: ${unitLabel} - Estimated Upfront Total: $${estimatedTotal.value}`,
  ]
  if (form.name.trim()) {
    lines.push(`Name: ${form.name.trim()} (${form.phone.trim()})`)
    lines.push(`Dates: ${form.startDate} to ${form.returnDate}`)
  }
  if (form.notes.trim()) {
    lines.push(`Notes: ${form.notes.trim()}`)
  }
  return `https://t.me/CLCAutoRental?text=${encodeURIComponent(lines.join('\n'))}`
})

useHead(() => {
  if (!car.value) return { title: 'CLC Auto Car Rental' }
  const rate = car.value.dailyRate === null
    ? `$${car.value.monthlyRate}/month`
    : `$${car.value.dailyRate}/day`
  return { title: `${car.value.name[locale.value]} - ${rate} | CLC Auto` }
})
</script>

<template>
  <div v-if="car" class="py-10 md:py-14">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <!-- Back Link -->
      <div>
        <NuxtLink
          to="/#cars"
          class="inline-flex items-center gap-2 text-sm font-semibold text-zinc-700 hover:text-brand-700 dark:text-zinc-300 dark:hover:text-brand-400 transition-colors"
        >
          <PhArrowLeft :size="17" weight="bold" />
          <span>{{ t.detail.backToCatalog }}</span>
        </NuxtLink>
      </div>

      <!-- Main 2-Column Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <!-- Left Column (7 cols): Photo, Overview, Grouped Specs, Rental Rules -->
        <div class="lg:col-span-7 space-y-8">
          <VehicleGallery :key="car.slug" :car="car" />

          <!-- Title & Metadata -->
          <div class="space-y-3">
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="px-3 py-1 rounded-lg bg-slate-200/80 dark:bg-zinc-800 text-xs font-semibold uppercase tracking-wide text-zinc-800 dark:text-zinc-200">
                {{ car.category }} · {{ car.year }}
              </span>
              <span class="px-3 py-1 rounded-lg bg-slate-200/80 dark:bg-zinc-800 font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300">
                {{ car.plate }}
              </span>
              <span
                v-if="!activeRental"
                class="px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-800 dark:text-emerald-300"
              >
                {{ t.catalog.availableNow }}
              </span>
              <span
                v-else
                class="px-3 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 font-mono text-xs font-semibold text-amber-800 dark:text-amber-300"
              >
                {{ t.catalog.nextAvailable }}: {{ activeRental.returnDate }}
              </span>
            </div>

            <h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              {{ car.name[locale] }}
            </h1>
            <p class="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-[62ch]">
              {{ car.tagline[locale] }}
            </p>
          </div>

          <!-- Grouped Specs Cards (2-col card grid clusters instead of 10-row hairline table) -->
          <div class="space-y-5 pt-2">
            <h2 class="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              {{ t.detail.specsHeading }}
            </h2>

            <div class="grid grid-cols-1 gap-4" :class="car.specs.included.length ? 'sm:grid-cols-3' : 'sm:grid-cols-2'">
              <!-- Cluster 1: Engine -->
              <div class="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-3">
                <div class="flex items-center gap-2 text-brand-700 dark:text-brand-400 font-semibold text-sm">
                  <PhEngine :size="19" weight="duotone" />
                  <span>{{ t.detail.groupPowertrain }}</span>
                </div>
                <div class="space-y-3 pt-1">
                  <div v-for="spec in car.specs.powertrain" :key="spec.label.en">
                    <span class="block text-xs text-zinc-500 dark:text-zinc-400">{{ spec.label[locale] }}</span>
                    <span class="block text-sm font-semibold text-zinc-900 dark:text-zinc-100">{{ spec.value[locale] }}</span>
                  </div>
                </div>
              </div>

              <!-- Cluster 2: Cabin -->
              <div class="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-3">
                <div class="flex items-center gap-2 text-brand-700 dark:text-brand-400 font-semibold text-sm">
                  <PhArmchair :size="19" weight="duotone" />
                  <span>{{ t.detail.groupCabin }}</span>
                </div>
                <div class="space-y-3 pt-1">
                  <div v-for="spec in car.specs.cabin" :key="spec.label.en">
                    <span class="block text-xs text-zinc-500 dark:text-zinc-400">{{ spec.label[locale] }}</span>
                    <span class="block text-sm font-semibold text-zinc-900 dark:text-zinc-100">{{ spec.value[locale] }}</span>
                  </div>
                </div>
              </div>

              <!-- Cluster 3: Included & Safety -->
              <div v-if="car.specs.included.length" class="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-3">
                <div class="flex items-center gap-2 text-brand-700 dark:text-brand-400 font-semibold text-sm">
                  <PhShieldCheck :size="19" weight="duotone" />
                  <span>{{ t.detail.groupIncluded }}</span>
                </div>
                <div class="space-y-3 pt-1">
                  <div v-for="spec in car.specs.included" :key="spec.label.en">
                    <span class="block text-xs text-zinc-500 dark:text-zinc-400">{{ spec.label[locale] }}</span>
                    <span class="block text-sm font-semibold text-zinc-900 dark:text-zinc-100">{{ spec.value[locale] }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Key Rental & Return Conditions Summary -->
          <div class="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 space-y-4">
            <h2 class="text-xl font-bold text-zinc-900 dark:text-zinc-50">
              {{ t.detail.conditionsHeading }}
            </h2>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              <div class="p-4 rounded-xl bg-slate-50 dark:bg-zinc-950/70 border border-zinc-200/70 dark:border-zinc-800 space-y-1.5">
                <PhCheckCircle :size="20" weight="fill" class="text-brand-700 dark:text-brand-400" />
                <p class="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {{ t.detail.paymentRule }}
                </p>
              </div>
              <div class="p-4 rounded-xl bg-slate-50 dark:bg-zinc-950/70 border border-zinc-200/70 dark:border-zinc-800 space-y-1.5">
                <PhCheckCircle :size="20" weight="fill" class="text-brand-700 dark:text-brand-400" />
                <p class="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {{ t.detail.contractRule }}
                </p>
              </div>
              <div class="p-4 rounded-xl bg-slate-50 dark:bg-zinc-950/70 border border-zinc-200/70 dark:border-zinc-800 space-y-1.5">
                <PhCheckCircle :size="20" weight="fill" class="text-brand-700 dark:text-brand-400" />
                <p class="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {{ t.detail.returnRule }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column (5 cols): Sticky Pricing & Upfront Estimator Panel -->
        <aside class="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 shadow-lg shadow-slate-900/5 space-y-6">
          <!-- Published Rates Box -->
          <div class="grid gap-3" :class="{ 'grid-cols-2': car.dailyRate !== null }">
            <div v-if="car.dailyRate !== null" class="p-4 rounded-xl bg-slate-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
              <span class="block text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {{ t.detail.dailyRate }}
              </span>
              <span class="mt-1 block font-mono text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                ${{ car.dailyRate }}
              </span>
            </div>

            <div class="p-4 rounded-xl bg-slate-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-center">
              <span class="block text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {{ t.detail.monthlyRate }}
              </span>
              <span
                v-if="car.monthlyRate"
                class="mt-1 block font-mono text-2xl sm:text-3xl font-bold text-brand-700 dark:text-brand-400"
              >
                ${{ car.monthlyRate }}
              </span>
              <span v-else class="mt-1 block text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                {{ t.detail.notOffered }}
              </span>
            </div>
          </div>

          <!-- Interactive Cost Estimator -->
          <div class="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-4">
            <h2 class="text-base font-bold text-zinc-900 dark:text-zinc-50">
              {{ t.detail.estimatorTitle }}
            </h2>

            <!-- Mode Switcher -->
            <div v-if="car.dailyRate !== null" class="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
              <button
                type="button"
                class="py-2 px-3 rounded-lg text-xs font-semibold transition-all"
                :class="
                  rentalMode === 'day'
                    ? 'bg-white dark:bg-zinc-800 text-brand-700 dark:text-brand-400 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400'
                "
                @click="switchMode('day')"
              >
                {{ t.detail.rentalModeDay }}
              </button>
              <button
                type="button"
                :disabled="!car.monthlyRate"
                class="py-2 px-3 rounded-lg text-xs font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                :class="
                  rentalMode === 'month'
                    ? 'bg-white dark:bg-zinc-800 text-brand-700 dark:text-brand-400 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400'
                "
                @click="switchMode('month')"
              >
                {{ t.detail.rentalModeMonth }}
              </button>
            </div>

            <!-- Stepper -->
            <div class="flex items-center justify-between p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950">
              <span class="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {{ rentalMode === 'day' ? t.detail.durationDays : t.detail.durationMonths }}
              </span>
              <div class="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Decrease duration"
                  class="w-8 h-8 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 flex items-center justify-center hover:border-brand-600 active:scale-[0.96]"
                  @click="adjustDuration(-1)"
                >
                  <PhMinus :size="14" weight="bold" />
                </button>
                <span class="w-8 text-center font-mono text-base font-bold text-zinc-900 dark:text-zinc-50">
                  {{ durationCount }}
                </span>
                <button
                  type="button"
                  aria-label="Increase duration"
                  class="w-8 h-8 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 flex items-center justify-center hover:border-brand-600 active:scale-[0.96]"
                  @click="adjustDuration(1)"
                >
                  <PhPlus :size="14" weight="bold" />
                </button>
              </div>
            </div>

            <!-- Calculated Upfront Total -->
            <div class="p-4 rounded-xl bg-brand-50/80 dark:bg-brand-950/40 border border-brand-200 dark:border-brand-900 flex items-center justify-between">
              <span class="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                {{ t.detail.estimatedTotal }}
              </span>
              <span class="font-mono text-2xl font-bold text-brand-700 dark:text-brand-400">
                ${{ estimatedTotal }}
              </span>
            </div>

            <p class="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              <PhInfo :size="16" class="text-brand-700 dark:text-brand-400 shrink-0 mt-0.5" />
              <span>{{ t.detail.upfrontNote }}</span>
            </p>
          </div>

          <!-- Action Buttons -->
          <div class="space-y-2.5 pt-1">
            <a
              :href="telegramShareUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold transition-all active:scale-[0.98] whitespace-nowrap shadow-sm"
            >
              <PhTelegramLogo :size="18" weight="fill" />
              <span>{{ t.detail.bookViaTelegram }}</span>
            </a>

            <button
              type="button"
              class="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-brand-600 dark:hover:border-brand-500 text-zinc-900 dark:text-zinc-100 text-sm font-semibold transition-all active:scale-[0.98] whitespace-nowrap"
              @click="openModal"
            >
              <PhCalendarBlank :size="17" weight="bold" />
              <span>{{ t.detail.requestModalOpen }}</span>
            </button>
          </div>
        </aside>
      </div>
    </div>

    <!-- Accessible Rental Request Modal (Labels strictly above inputs, WCAG AA contrast) -->
    <div
      v-if="showRequestModal"
      role="dialog"
      aria-modal="true"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-sm"
    >
      <div class="w-full max-w-lg rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 shadow-2xl space-y-5">
        <div class="flex items-start justify-between gap-4">
          <div>
            <h2 class="text-xl font-bold text-zinc-900 dark:text-zinc-50">
              {{ t.detail.requestDrawerTitle }}
            </h2>
            <p class="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {{ t.detail.requestDrawerSub }}
            </p>
          </div>
          <button
            type="button"
            :aria-label="t.detail.closeModal"
            class="w-8 h-8 rounded-lg border border-zinc-300 dark:border-zinc-700 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            @click="showRequestModal = false"
          >
            <PhX :size="16" weight="bold" />
          </button>
        </div>

        <form v-if="!requestSubmitted" class="space-y-4" @submit.prevent="submitRequest">
          <div class="grid gap-1.5">
            <label for="req-name" class="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
              {{ t.detail.fieldName }}
            </label>
            <input
              id="req-name"
              v-model="form.name"
              type="text"
              required
              class="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
            />
          </div>

          <div class="grid gap-1.5">
            <label for="req-phone" class="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
              {{ t.detail.fieldPhone }}
            </label>
            <input
              id="req-phone"
              v-model="form.phone"
              type="text"
              required
              class="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
            />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="grid gap-1.5">
              <label for="req-start" class="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                {{ t.detail.fieldStartDate }}
              </label>
              <input
                id="req-start"
                v-model="form.startDate"
                type="date"
                required
                class="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>
            <div class="grid gap-1.5">
              <label for="req-return" class="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                {{ t.detail.fieldReturnDate }}
              </label>
              <input
                id="req-return"
                v-model="form.returnDate"
                type="date"
                required
                class="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>
          </div>

          <div class="grid gap-1.5">
            <label for="req-notes" class="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
              {{ t.detail.fieldNotes }}
            </label>
            <textarea
              id="req-notes"
              v-model="form.notes"
              rows="2"
              class="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
            />
          </div>

          <p v-if="formError" class="text-xs font-semibold text-red-600 dark:text-red-400">
            {{ formError }}
          </p>

          <div class="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              class="px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 text-sm font-semibold text-zinc-700 dark:text-zinc-300"
              @click="showRequestModal = false"
            >
              {{ t.detail.closeModal }}
            </button>
            <button
              type="submit"
              class="px-5 py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold transition-colors"
            >
              {{ t.detail.submitRequest }}
            </button>
          </div>
        </form>

        <!-- Confirmation State -->
        <div v-else class="space-y-4">
          <div class="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 space-y-1.5">
            <h3 class="text-base font-bold text-emerald-900 dark:text-emerald-200">
              {{ t.detail.requestSentTitle }}
            </h3>
            <p class="text-sm text-emerald-800 dark:text-emerald-300 leading-relaxed">
              {{ t.detail.requestSentBody }}
            </p>
          </div>

          <div class="p-4 rounded-xl bg-slate-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-800 dark:text-zinc-200 space-y-1">
            <p>{{ car.name.en }} ({{ car.plate }})</p>
            <p>{{ form.name }} · {{ form.phone }}</p>
            <p>{{ form.startDate }} -> {{ form.returnDate }}</p>
          </div>

          <div class="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              class="px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 text-sm font-semibold text-zinc-700 dark:text-zinc-300"
              @click="showRequestModal = false"
            >
              {{ t.detail.closeModal }}
            </button>
            <a
              :href="telegramShareUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold"
            >
              <PhTelegramLogo :size="17" weight="fill" />
              <span>{{ t.detail.openTelegramNow }}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
