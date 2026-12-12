<script setup lang="ts">
import {
  PhPlus,
  PhCheckCircle,
  PhWarningCircle,
  PhClockCountdown,
  PhCarProfile,
  PhTelegramLogo,
  PhArrowCounterClockwise,
  PhMagnifyingGlass,
  PhX,
  PhCopy,
  PhCheck,
} from '@phosphor-icons/vue'
import type {
  StaffRentalRecord,
  ComputedRentalStatus,
  PaymentStatus,
} from '~/composables/useFleet'

const { locale, t } = useLocale()
const {
  vehicles,
  rentals,
  getDaysUntilReturn,
  computeStatus,
  getActiveRentalForCar,
  markAsReturned,
  addRental,
  resetDemoRentals,
  offsetDateString,
} = useFleet()

type DashboardTab = 'awaiting' | 'overdue' | 'due_soon' | 'active' | 'returned'

const activeTab = ref<DashboardTab>('awaiting')
const searchQuery = ref('')

// Enrich records with live computed status & days remaining
const enrichedRentals = computed(() =>
  rentals.value.map((record) => {
    const vehicle = vehicles.value.find((item) => item.slug === record.carSlug)
    return {
      ...record,
      carName: vehicle?.name[locale.value] ?? record.carName,
      status: computeStatus(record),
      daysLeft: getDaysUntilReturn(record.returnDate),
    }
  })
)

const counts = computed(() => {
  const list = enrichedRentals.value
  const overdue = list.filter((r) => r.status === 'overdue').length
  const dueSoon = list.filter((r) => r.status === 'due_soon').length
  const active = list.filter((r) => r.status === 'active').length
  const returned = list.filter((r) => r.status === 'returned').length
  const awaiting = overdue + dueSoon + active
  const availableCars = vehicles.value.filter((v) => !getActiveRentalForCar(v.slug)).length
  return { overdue, dueSoon, active, returned, awaiting, availableCars }
})

const filteredRows = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return enrichedRentals.value
    .filter((row) => {
      if (activeTab.value === 'awaiting' && row.status === 'returned') return false
      if (activeTab.value !== 'awaiting' && row.status !== activeTab.value) return false
      if (!q) return true
      return (
        row.customerName.toLowerCase().includes(q) ||
        row.carName.toLowerCase().includes(q) ||
        row.plate.toLowerCase().includes(q) ||
        row.customerTelegram.toLowerCase().includes(q)
      )
    })
    .sort((a, b) => a.returnDate.localeCompare(b.returnDate))
})

// New Rental Modal State
const showNewModal = ref(false)
const formError = ref('')
const availableVehicles = computed(() =>
  vehicles.value.filter((v) => !getActiveRentalForCar(v.slug))
)

const newForm = reactive({
  carSlug: '',
  customerName: '',
  customerPhone: '',
  customerTelegram: '',
  startDate: offsetDateString(0),
  returnDate: offsetDateString(3),
  amountUsd: 105 as number | '',
  paymentStatus: 'paid' as PaymentStatus,
  notes: '',
})

const recalcAmount = () => {
  const car = vehicles.value.find((v) => v.slug === newForm.carSlug)
  if (!car || !newForm.startDate || !newForm.returnDate) return
  const [sy, sm, sd] = newForm.startDate.split('-').map(Number)
  const [ey, em, ed] = newForm.returnDate.split('-').map(Number)
  const start = new Date(sy, (sm || 1) - 1, sd || 1)
  const end = new Date(ey, (em || 1) - 1, ed || 1)
  const days = Math.max(1, Math.round((end.getTime() - start.getTime()) / 86400000))
  if (car.dailyRate === null) {
    newForm.amountUsd = days % 30 === 0 && car.monthlyRate ? (days / 30) * car.monthlyRate : ''
  } else if (days >= 30 && car.monthlyRate) {
    const months = Math.floor(days / 30)
    const remDays = days % 30
    newForm.amountUsd = months * car.monthlyRate + remDays * car.dailyRate
  } else {
    newForm.amountUsd = days * car.dailyRate
  }
}

watch([() => newForm.carSlug, () => newForm.startDate, () => newForm.returnDate], () => {
  recalcAmount()
})

const openNewRentalModal = () => {
  formError.value = ''
  const firstFree = availableVehicles.value[0] || vehicles.value[0]
  newForm.carSlug = firstFree ? firstFree.slug : ''
  newForm.customerName = ''
  newForm.customerPhone = ''
  newForm.customerTelegram = ''
  newForm.startDate = offsetDateString(0)
  newForm.returnDate = offsetDateString(3)
  newForm.paymentStatus = 'paid'
  newForm.notes = ''
  recalcAmount()
  showNewModal.value = true
}

const submitNewRental = () => {
  if (!newForm.carSlug) {
    formError.value = t.value.staff.errors.selectVehicle
    return
  }
  if (!newForm.customerName.trim() || !newForm.customerPhone.trim()) {
    formError.value = t.value.staff.errors.customerDetails
    return
  }
  if (newForm.returnDate < newForm.startDate) {
    formError.value = t.value.staff.errors.invalidReturnDate
    return
  }
  addRental({
    carSlug: newForm.carSlug,
    customerName: newForm.customerName,
    customerTelegram: newForm.customerTelegram,
    customerPhone: newForm.customerPhone,
    startDate: newForm.startDate,
    returnDate: newForm.returnDate,
    amountUsd: Number(newForm.amountUsd),
    paymentStatus: newForm.paymentStatus,
    notes: newForm.notes,
  })
  showNewModal.value = false
  activeTab.value = 'awaiting'
}

// Telegram Reminder Preview Modal
const reminderTarget = ref<(StaffRentalRecord & { status: ComputedRentalStatus; daysLeft: number }) | null>(null)
const copiedReminder = ref(false)

const reminderMessage = computed(() => {
  const r = reminderTarget.value
  if (!r) return ''
  const message = r.status === 'overdue'
    ? t.value.staff.reminder.overdueMessage
    : t.value.staff.reminder.dueMessage
  return message
    .replace('{name}', r.customerName)
    .replace('{car}', r.carName)
    .replace('{plate}', r.plate)
    .replace('{date}', r.returnDate)
})

const copyReminderText = async () => {
  if (!import.meta.client || !reminderMessage.value) return
  await navigator.clipboard.writeText(reminderMessage.value)
  copiedReminder.value = true
  setTimeout(() => {
    copiedReminder.value = false
  }, 2000)
}

const statusLabel = (status: ComputedRentalStatus, daysLeft: number): string => {
  const labels = t.value.staff.status
  if (status === 'overdue') return labels.overdue.replace('{days}', String(Math.abs(daysLeft)))
  if (status === 'due_soon') {
    return daysLeft === 0 ? labels.dueToday : labels.dueIn.replace('{days}', String(daysLeft))
  }
  if (status === 'active') return labels.active.replace('{days}', String(daysLeft))
  return labels.returned
}

const statusBadgeClasses = (status: ComputedRentalStatus): string => {
  if (status === 'overdue') {
    return 'bg-red-50 dark:bg-red-950/60 border-red-200 dark:border-red-800 text-red-800 dark:text-red-300'
  }
  if (status === 'due_soon') {
    return 'bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300'
  }
  if (status === 'active') {
    return 'bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-800 text-brand-800 dark:text-brand-300'
  }
  return 'bg-zinc-100 dark:bg-zinc-800 border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300'
}

useHead({
  title: computed(() => `${t.value.staff.title} | CLC Auto Car Rental`),
})

const dashboardTabs = computed(() => [
  { id: 'awaiting', label: t.value.staff.tabs.awaitingReturn, count: counts.value.awaiting },
  { id: 'overdue', label: t.value.staff.tabs.overdue, count: counts.value.overdue },
  { id: 'due_soon', label: t.value.staff.tabs.dueSoon, count: counts.value.dueSoon },
  { id: 'active', label: t.value.staff.tabs.active, count: counts.value.active },
  { id: 'returned', label: t.value.staff.tabs.returnedHistory, count: counts.value.returned },
])
</script>

<template>
  <div class="py-10 md:py-14">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <!-- Dashboard Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="space-y-1">
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            {{ t.staff.title }}
          </h1>
          <p class="text-sm text-zinc-600 dark:text-zinc-400">
            {{ t.staff.subtitle }}
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            class="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-zinc-400 text-zinc-700 dark:text-zinc-300 text-xs font-semibold transition-colors active:scale-[0.98]"
            @click="resetDemoRentals"
          >
            <PhArrowCounterClockwise :size="15" weight="bold" />
            <span>{{ t.staff.resetDemo }}</span>
          </button>

          <button
            type="button"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold transition-all active:scale-[0.98] shadow-sm whitespace-nowrap"
            @click="openNewRentalModal"
          >
            <PhPlus :size="17" weight="bold" />
            <span>{{ t.staff.recordRental }}</span>
          </button>
        </div>
      </div>

      <!-- Summary KPI Strip (Tabular Mono Numbers) -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          class="text-left rounded-2xl border border-red-200/90 dark:border-red-900/60 bg-white dark:bg-zinc-900 p-5 space-y-2 hover:border-red-400 transition-colors"
          @click="activeTab = 'overdue'"
        >
          <div class="flex items-center justify-between text-xs font-semibold text-red-700 dark:text-red-400">
            <span>{{ t.staff.kpis.overdueReturns }}</span>
            <PhWarningCircle :size="18" weight="fill" />
          </div>
          <p class="font-mono text-3xl font-bold text-zinc-900 dark:text-zinc-50">
            {{ counts.overdue }}
          </p>
        </button>

        <button
          type="button"
          class="text-left rounded-2xl border border-amber-200/90 dark:border-amber-900/60 bg-white dark:bg-zinc-900 p-5 space-y-2 hover:border-amber-400 transition-colors"
          @click="activeTab = 'due_soon'"
        >
          <div class="flex items-center justify-between text-xs font-semibold text-amber-700 dark:text-amber-400">
            <span>{{ t.staff.kpis.dueWithin48h }}</span>
            <PhClockCountdown :size="18" weight="fill" />
          </div>
          <p class="font-mono text-3xl font-bold text-zinc-900 dark:text-zinc-50">
            {{ counts.dueSoon }}
          </p>
        </button>

        <button
          type="button"
          class="text-left rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-2 hover:border-brand-600 transition-colors"
          @click="activeTab = 'awaiting'"
        >
          <div class="flex items-center justify-between text-xs font-semibold text-brand-700 dark:text-brand-400">
            <span>{{ t.staff.kpis.outOnRent }}</span>
            <PhCarProfile :size="18" weight="fill" />
          </div>
          <p class="font-mono text-3xl font-bold text-zinc-900 dark:text-zinc-50">
            {{ counts.awaiting }}
          </p>
        </button>

        <div class="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-2">
          <div class="flex items-center justify-between text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <span>{{ t.staff.kpis.availableInYard }}</span>
            <PhCheckCircle :size="18" weight="fill" />
          </div>
          <p class="font-mono text-3xl font-bold text-zinc-900 dark:text-zinc-50">
            {{ counts.availableCars }} / {{ vehicles.length }}
          </p>
        </div>
      </div>

      <!-- Filter Tabs & Search Bar -->
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div class="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            v-for="tab in dashboardTabs"
            :key="tab.id"
            type="button"
            class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap"
            :class="
              activeTab === tab.id
                ? 'bg-brand-700 text-white shadow-sm'
                : 'bg-white dark:bg-zinc-900 border border-zinc-300/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-brand-600'
            "
            @click="activeTab = tab.id as DashboardTab"
          >
            <span>{{ tab.label }}</span>
            <span
              class="px-1.5 py-0.5 rounded-md font-mono text-[11px]"
              :class="
                activeTab === tab.id
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
              "
            >
              {{ tab.count }}
            </span>
          </button>
        </div>

        <div class="relative w-full lg:w-72">
          <label for="staff-search" class="sr-only">{{ t.staff.searchLabel }}</label>
          <PhMagnifyingGlass
            :size="16"
            class="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none"
          />
          <input
            id="staff-search"
            v-model="searchQuery"
            type="search"
            :placeholder="t.staff.searchPlaceholder"
            class="w-full pl-9 pr-3.5 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-brand-600"
          />
        </div>
      </div>

      <!-- Rentals Table / Responsive Card Ledger -->
      <div class="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
        <div v-if="filteredRows.length > 0" class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-zinc-200 dark:border-zinc-800 bg-slate-100/80 dark:bg-zinc-950/60 text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                <th class="py-3.5 px-4 sm:px-5">{{ t.staff.table.vehiclePlate }}</th>
                <th class="py-3.5 px-4">{{ t.staff.table.customer }}</th>
                <th class="py-3.5 px-4">{{ t.staff.table.rentalDates }}</th>
                <th class="py-3.5 px-4">{{ t.staff.table.payment }}</th>
                <th class="py-3.5 px-4">{{ t.staff.table.returnStatus }}</th>
                <th class="py-3.5 px-4 sm:px-5 text-right">{{ t.staff.table.actions }}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-zinc-200/80 dark:divide-zinc-800/80 text-sm">
              <tr
                v-for="row in filteredRows"
                :key="row.id"
                class="hover:bg-slate-50/80 dark:hover:bg-zinc-950/40 transition-colors"
              >
                <!-- Vehicle -->
                <td class="py-4 px-4 sm:px-5 align-top">
                  <div class="font-bold text-zinc-900 dark:text-zinc-50">
                    {{ row.carName }}
                  </div>
                  <div class="mt-0.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {{ row.plate }} · {{ row.id }}
                  </div>
                </td>

                <!-- Customer -->
                <td class="py-4 px-4 align-top">
                  <div class="font-semibold text-zinc-900 dark:text-zinc-100">
                    {{ row.customerName }}
                  </div>
                  <div class="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400 font-mono">
                    {{ row.customerPhone }} · {{ row.customerTelegram }}
                  </div>
                  <p v-if="row.notes" class="mt-1 text-xs text-zinc-500 dark:text-zinc-400 max-w-[30ch]">
                    {{ row.notes }}
                  </p>
                </td>

                <!-- Dates -->
                <td class="py-4 px-4 align-top font-mono text-xs">
                  <div class="text-zinc-600 dark:text-zinc-400">
                    {{ t.staff.table.start }} <span class="text-zinc-900 dark:text-zinc-200">{{ row.startDate }}</span>
                  </div>
                  <div class="mt-1 font-semibold text-zinc-900 dark:text-zinc-100">
                    {{ t.staff.table.due }} {{ row.returnDate }}
                  </div>
                  <div v-if="row.returnedAt" class="mt-1 text-emerald-700 dark:text-emerald-400">
                    {{ t.staff.table.returned }} {{ row.returnedAt }}
                  </div>
                </td>

                <!-- Payment -->
                <td class="py-4 px-4 align-top">
                  <div class="font-mono font-bold text-zinc-900 dark:text-zinc-50">
                    ${{ row.amountUsd }}
                  </div>
                  <span
                    class="mt-1 inline-block px-2 py-0.5 rounded-md text-[11px] font-semibold"
                    :class="
                      row.paymentStatus === 'paid'
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                        : 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                    "
                  >
                    {{ row.paymentStatus === 'paid' ? t.staff.table.paid : t.staff.table.pending }}
                  </span>
                </td>

                <!-- Computed Status -->
                <td class="py-4 px-4 align-top">
                  <span
                    class="inline-flex items-center px-2.5 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap"
                    :class="statusBadgeClasses(row.status)"
                  >
                    {{ statusLabel(row.status, row.daysLeft) }}
                  </span>
                </td>

                <!-- Actions -->
                <td class="py-4 px-4 sm:px-5 align-top text-right">
                  <div v-if="row.status !== 'returned'" class="inline-flex flex-wrap items-center justify-end gap-2">
                    <button
                      type="button"
                      class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-brand-600 text-xs font-semibold text-zinc-800 dark:text-zinc-200 transition-colors whitespace-nowrap"
                      @click="reminderTarget = row"
                    >
                      <PhTelegramLogo :size="14" weight="fill" class="text-brand-700 dark:text-brand-400" />
                      <span>{{ t.staff.table.reminder }}</span>
                    </button>

                    <button
                      type="button"
                      class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-semibold transition-all active:scale-[0.98] whitespace-nowrap"
                      @click="markAsReturned(row.id)"
                    >
                      <PhCheckCircle :size="15" weight="bold" />
                      <span>{{ t.staff.table.markReturned }}</span>
                    </button>
                  </div>
                  <span v-else class="text-xs text-zinc-500 dark:text-zinc-400">
                    {{ t.staff.table.completed }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Empty Table State -->
        <div v-else class="p-12 text-center space-y-3">
          <p class="text-base font-semibold text-zinc-800 dark:text-zinc-200">
            {{ t.staff.emptyTitle }}
          </p>
          <p class="text-sm text-zinc-500 dark:text-zinc-400">
            {{ t.staff.emptyBody }}
          </p>
        </div>
      </div>
    </div>

    <!-- Modal 1: Record New Rental -->
    <div
      v-if="showNewModal"
      role="dialog"
      aria-modal="true"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-sm"
    >
      <div class="w-full max-w-lg rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 shadow-2xl space-y-5 max-h-[92dvh] overflow-y-auto">
        <div class="flex items-start justify-between gap-4">
          <div>
            <h2 class="text-xl font-bold text-zinc-900 dark:text-zinc-50">
              {{ t.staff.modal.title }}
            </h2>
            <p class="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
              {{ t.staff.modal.subtitle }}
            </p>
          </div>
          <button
            type="button"
            :aria-label="t.staff.modal.close"
            class="w-8 h-8 rounded-lg border border-zinc-300 dark:border-zinc-700 flex items-center justify-center text-zinc-700 dark:text-zinc-300"
            @click="showNewModal = false"
          >
            <PhX :size="16" weight="bold" />
          </button>
        </div>

        <form class="space-y-4" @submit.prevent="submitNewRental">
          <div class="grid gap-1.5">
            <label for="new-car" class="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
              {{ t.staff.modal.assignedVehicle }}
            </label>
            <select
              id="new-car"
              v-model="newForm.carSlug"
              class="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
            >
              <option
                v-for="v in vehicles"
                :key="v.slug"
                :value="v.slug"
              >
                {{ v.name[locale] }} ({{ v.plate }}) -
                {{ v.dailyRate === null ? `$${v.monthlyRate} ${t.staff.modal.perMonth}` : `$${v.dailyRate} ${t.staff.modal.perDay}` }}
                {{ getActiveRentalForCar(v.slug) ? `[${t.staff.modal.currentlyOut}]` : `[${t.staff.modal.inYard}]` }}
              </option>
            </select>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="grid gap-1.5">
              <label for="new-cust" class="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                {{ t.staff.modal.customerName }}
              </label>
              <input
                id="new-cust"
                v-model="newForm.customerName"
                type="text"
                required
                class="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>

            <div class="grid gap-1.5">
              <label for="new-phone" class="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                {{ t.staff.modal.phoneNumber }}
              </label>
              <input
                id="new-phone"
                v-model="newForm.customerPhone"
                type="text"
                required
                class="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>
          </div>

          <div class="grid gap-1.5">
            <label for="new-tg" class="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
              {{ t.staff.modal.telegramHandle }}
            </label>
            <input
              id="new-tg"
              v-model="newForm.customerTelegram"
              type="text"
              placeholder="@username"
              class="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-brand-600"
            />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="grid gap-1.5">
              <label for="new-start" class="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                {{ t.staff.modal.rentalStart }}
              </label>
              <input
                id="new-start"
                v-model="newForm.startDate"
                type="date"
                required
                class="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>

            <div class="grid gap-1.5">
              <label for="new-return" class="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                {{ t.staff.modal.returnDate }}
              </label>
              <input
                id="new-return"
                v-model="newForm.returnDate"
                type="date"
                required
                class="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="grid gap-1.5">
              <label for="new-amt" class="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                {{ t.staff.modal.rentalAmount }}
              </label>
              <input
                id="new-amt"
                v-model.number="newForm.amountUsd"
                type="number"
                min="1"
                required
                class="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>

            <div class="grid gap-1.5">
              <label for="new-pay" class="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                {{ t.staff.modal.paymentStatus }}
              </label>
              <select
                id="new-pay"
                v-model="newForm.paymentStatus"
                class="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
              >
                <option value="paid">{{ t.staff.modal.paidInFull }}</option>
                <option value="pending">{{ t.staff.modal.pendingVerification }}</option>
              </select>
            </div>
          </div>

          <div class="grid gap-1.5">
            <label for="new-notes" class="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
              {{ t.staff.modal.notes }}
            </label>
            <input
              id="new-notes"
              v-model="newForm.notes"
              type="text"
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
              @click="showNewModal = false"
            >
              {{ t.staff.modal.cancel }}
            </button>
            <button
              type="submit"
              class="px-5 py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold"
            >
              {{ t.staff.modal.save }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Modal 2: Telegram Return Reminder Preview -->
    <div
      v-if="reminderTarget"
      role="dialog"
      aria-modal="true"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-sm"
    >
      <div class="w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-2xl space-y-4">
        <div class="flex items-start justify-between gap-3">
          <div>
            <h2 class="text-lg font-bold text-zinc-900 dark:text-zinc-50">
              {{ t.staff.reminder.title }}
            </h2>
            <p class="text-xs text-zinc-600 dark:text-zinc-400 font-mono mt-0.5">
              {{ t.staff.reminder.recipient }}: {{ reminderTarget.customerName }} ({{ reminderTarget.customerTelegram }})
            </p>
          </div>
          <button
            type="button"
            :aria-label="t.staff.modal.close"
            class="w-8 h-8 rounded-lg border border-zinc-300 dark:border-zinc-700 flex items-center justify-center text-zinc-700 dark:text-zinc-300"
            @click="reminderTarget = null"
          >
            <PhX :size="15" weight="bold" />
          </button>
        </div>

        <div class="p-4 rounded-xl bg-slate-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
          {{ reminderMessage }}
        </div>

        <div class="flex items-center justify-end gap-2.5 pt-1">
          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs font-semibold text-zinc-800 dark:text-zinc-200"
            @click="copyReminderText"
          >
            <PhCheck v-if="copiedReminder" :size="15" weight="bold" class="text-emerald-600" />
            <PhCopy v-else :size="15" weight="bold" />
            <span>{{ copiedReminder ? t.staff.reminder.copied : t.staff.reminder.copy }}</span>
          </button>

          <a
            :href="`https://t.me/${reminderTarget.customerTelegram.replace('@', '')}?text=${encodeURIComponent(reminderMessage)}`"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-semibold"
          >
            <PhTelegramLogo :size="15" weight="fill" />
            <span>{{ t.staff.reminder.openTelegram }}</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
