<script setup lang="ts">
import type { VehicleItem } from '~/composables/useFleet'

const props = defineProps<{ car: VehicleItem }>()
const { locale, t } = useLocale()
const photoIndex = ref(0)
const selectedColor = ref(props.car.photos?.find((photo) => photo.color)?.color ?? null)
const interiorLabels = {
  en: 'Red interior',
  km: 'ផ្នែកខាងក្នុងពណ៌ក្រហម',
  zh: '红色内饰',
}

const photos = computed(() => {
  const car = props.car
  const carName = car.name[locale.value]
  const carPhotos = car.photos
    ? car.photos.map((photo) => ({
        src: photo.src,
        thumbnail: photo.thumbnail ?? photo.src,
        alt: `${carName} · ${photo.label[locale.value]}`,
        color: photo.color,
      }))
    : [{ src: car.image, thumbnail: car.image, alt: carName }]
  const interiorPhoto = {
    src: '/images/lexus-ct200h/interior.webp',
    thumbnail: '/images/lexus-ct200h/interior-thumb.webp',
    alt: `${carName} · ${interiorLabels[locale.value]}`,
  }

  return carPhotos.some((photo) => photo.src === interiorPhoto.src)
    ? carPhotos
    : [...carPhotos, interiorPhoto]
})

const selectedPhoto = computed(() => photos.value[photoIndex.value])
const colors = computed(() => {
  const seen = new Set<string>()
  return photos.value.flatMap((photo, index) => {
    if (!photo.color || seen.has(photo.color)) return []
    seen.add(photo.color)
    return [{ color: photo.color, index }]
  })
})
const galleryPhotos = computed(() => photos.value.flatMap((photo, index) => {
  if (selectedColor.value && photo.color && photo.color !== selectedColor.value) return []
  return [{ photo, index }]
}))

const selectPhoto = (index: number) => {
  photoIndex.value = index
  const color = photos.value[index].color
  if (color) selectedColor.value = color
}

const selectColor = (color: 'black' | 'white', index: number) => {
  selectedColor.value = color
  photoIndex.value = index
}
</script>

<template>
  <div class="space-y-4">
    <div
      class="rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900"
      :class="photos.length > 1 ? 'aspect-[4/3] sm:aspect-[16/10]' : 'aspect-[16/10]'"
    >
      <img
        :src="selectedPhoto.src"
        :alt="selectedPhoto.alt"
        class="w-full h-full"
        :class="photos.length > 1 ? 'object-contain' : 'object-cover'"
      />
    </div>

    <div
      v-if="colors.length > 1"
      role="group"
      :aria-label="t.detail.vehicleColors"
      class="flex flex-wrap gap-2"
    >
      <button
        v-for="option in colors"
        :key="option.color"
        type="button"
        :aria-pressed="selectedColor === option.color"
        :aria-label="t.detail.colors[option.color]"
        class="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        :class="selectedColor === option.color ? 'border-brand-600 dark:border-brand-400' : 'border-zinc-200 hover:border-zinc-500 dark:border-zinc-700 dark:hover:border-zinc-400'"
        @click="selectColor(option.color, option.index)"
      >
        <span
          aria-hidden="true"
          class="h-4 w-4 rounded-full border border-zinc-300 dark:border-zinc-600"
          :class="option.color === 'black' ? 'bg-zinc-950' : 'bg-white'"
        />
        {{ t.detail.colors[option.color] }}
      </button>
    </div>

    <div
      v-if="galleryPhotos.length > 1"
      role="group"
      :aria-label="t.detail.vehiclePhotos"
      class="grid gap-2 sm:gap-3"
      :class="galleryPhotos.length > 5 ? 'grid-cols-6' : 'grid-cols-5'"
    >
      <button
        v-for="item in galleryPhotos"
        :key="item.photo.src"
        type="button"
        :aria-pressed="photoIndex === item.index"
        :aria-label="item.photo.alt"
        class="aspect-[4/3] rounded-lg overflow-hidden border-2 p-0.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        :class="photoIndex === item.index ? 'border-brand-600 dark:border-brand-400' : 'border-zinc-200 hover:border-zinc-500 dark:border-zinc-700 dark:hover:border-zinc-400'"
        @click="selectPhoto(item.index)"
      >
        <img
          :src="item.photo.thumbnail"
          alt=""
          loading="lazy"
          class="w-full h-full object-cover rounded-md"
        />
      </button>
    </div>
  </div>
</template>
