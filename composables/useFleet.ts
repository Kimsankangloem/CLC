import type { LocaleCode } from './useLocale'

export type VehicleCategory = 'sedan' | 'hatchback' | 'suv' | 'mpv' | 'pickup'

export interface VehicleSpecItem {
  label: Record<LocaleCode, string>
  value: Record<LocaleCode, string>
}

interface VehiclePhoto {
  src: string
  thumbnail?: string
  label: Record<LocaleCode, string>
  color?: 'black' | 'white'
}

export interface VehicleItem {
  slug: string
  plate: string
  category: VehicleCategory
  year: number
  image: string
  photos?: [VehiclePhoto, ...VehiclePhoto[]]
  dailyRate: number | null
  monthlyRate: number | null // null when only daily rental is offered
  seats: number
  name: Record<LocaleCode, string>
  tagline: Record<LocaleCode, string>
  transmission: Record<LocaleCode, string>
  fuel: Record<LocaleCode, string>
  consumption?: string
  specs: {
    powertrain: VehicleSpecItem[]
    cabin: VehicleSpecItem[]
    included: VehicleSpecItem[]
  }
}

export type PaymentStatus = 'paid' | 'pending'

export interface StaffRentalRecord {
  id: string
  carSlug: string
  carName: string
  plate: string
  customerName: string
  customerTelegram: string
  customerPhone: string
  startDate: string // YYYY-MM-DD
  returnDate: string // YYYY-MM-DD
  amountUsd: number
  paymentStatus: PaymentStatus
  returnedAt: string | null // ISO date string when marked returned
  notes?: string
}

export type ComputedRentalStatus = 'active' | 'due_soon' | 'overdue' | 'returned'

const paintPreviewLabels = {
  black: { en: 'Black paint preview', km: 'គំរូពណ៌ខ្មៅ', zh: '黑色车漆预览' },
  white: { en: 'White paint preview', km: 'គំរូពណ៌ស', zh: '白色车漆预览' },
}

const paintPreview = (model: string, color: keyof typeof paintPreviewLabels): VehiclePhoto => ({
  src: `/images/color-samples/${model}-${color}.webp`,
  thumbnail: `/images/color-samples/${model}-${color}-thumb.webp`,
  label: paintPreviewLabels[color],
  color,
})

const blackAndWhitePhotos = (model: string): [VehiclePhoto, VehiclePhoto] => [
  paintPreview(model, 'black'),
  paintPreview(model, 'white'),
]

const LEXUS_CT200H_PHOTOS = [
  {
    src: '/images/lexus-ct200h/side.webp',
    thumbnail: '/images/lexus-ct200h/side-thumb.webp',
    label: { en: 'Black exterior', km: 'ពណ៌ខ្មៅខាងក្រៅ', zh: '黑色车身' },
    color: 'black',
  },
  paintPreview('lexus-ct200h', 'white'),
  {
    src: '/images/lexus-ct200h/front-left.webp',
    thumbnail: '/images/lexus-ct200h/front-left-thumb.webp',
    label: { en: 'Front left view', km: 'ទិដ្ឋភាពមុខខាងឆ្វេង', zh: '左前方' },
    color: 'black',
  },
  {
    src: '/images/lexus-ct200h/front-right.webp',
    thumbnail: '/images/lexus-ct200h/front-right-thumb.webp',
    label: { en: 'Front right view', km: 'ទិដ្ឋភាពមុខខាងស្តាំ', zh: '右前方' },
    color: 'black',
  },
  {
    src: '/images/lexus-ct200h/rear.webp',
    thumbnail: '/images/lexus-ct200h/rear-thumb.webp',
    label: { en: 'Rear view', km: 'ទិដ្ឋភាពខាងក្រោយ', zh: '车尾' },
    color: 'black',
  },
  {
    src: '/images/lexus-ct200h/interior.webp',
    thumbnail: '/images/lexus-ct200h/interior-thumb.webp',
    label: { en: 'Red interior', km: 'ផ្នែកខាងក្នុងពណ៌ក្រហម', zh: '红色内饰' },
  },
] satisfies NonNullable<VehicleItem['photos']>

const FLEET_DATA: VehicleItem[] = [
  {
    slug: 'toyota-prius',
    plate: 'PP 2BS-4812',
    category: 'sedan',
    year: 2019,
    image: '/images/toyota-prius.jpg',
    photos: [
      {
        src: '/images/toyota-prius.jpg',
        label: { en: 'White exterior', km: 'ពណ៌សខាងក្រៅ', zh: '白色车身' },
        color: 'white',
      },
      paintPreview('toyota-prius', 'black'),
    ],
    dailyRate: 35,
    monthlyRate: 350,
    seats: 5,
    name: {
      en: 'Toyota Prius Hybrid',
      km: 'Toyota Prius Hybrid',
      zh: '丰田普锐斯混动 (Toyota Prius)',
    },
    tagline: {
      en: 'Ultra-low fuel consumption commuter hatchback ideal for daily Phnom Penh driving and monthly stays.',
      km: 'រថយន្តសន្សំសំចៃសាំងខ្ពស់ សាកសមបំផុតសម្រាប់ការធ្វើដំណើរប្រចាំថ្ងៃ និងជួលប្រចាំខែនៅភ្នំពេញ។',
      zh: '超低油耗混动家轿，适合金边市区日常通勤与长期包月租用。',
    },
    transmission: {
      en: 'Automatic (e-CVT)',
      km: 'លេខអូតូ (e-CVT)',
      zh: '自动挡 (e-CVT)',
    },
    fuel: {
      en: 'Hybrid Petrol',
      km: 'សាំង Hybrid',
      zh: '油电混合',
    },
    consumption: '4.1 L / 100 km',
    specs: {
      powertrain: [
        {
          label: { en: 'Engine', km: 'ម៉ាស៊ីន', zh: '发动机' },
          value: { en: '1.8L Hybrid Synergy', km: '1.8L Hybrid', zh: '1.8L 油电混动' },
        },
        {
          label: { en: 'Fuel Economy', km: 'កម្រិតស៊ីសាំង', zh: '百公里油耗' },
          value: { en: '4.1 L / 100 km', km: '4.1 លីត្រ / 100 គ.ម', zh: '4.1 升 / 100 公里' },
        },
      ],
      cabin: [
        {
          label: { en: 'Seating', km: 'ចំនួនកៅអី', zh: '座位数' },
          value: { en: '5 Adults + Fold-flat Trunk', km: '៥ កៅអី និងឃ្លុបក្រោយធំ', zh: '5 座宽敞掀背行李舱' },
        },
        {
          label: { en: 'Climate & Media', km: 'ម៉ាស៊ីនត្រជាក់ និងអេក្រង់', zh: '空调与多媒体' },
          value: { en: 'Cold A/C, Bluetooth, Backup Cam', km: 'ម៉ាស៊ីនត្រជាក់ Bluetooth កាមេរ៉ាក្រោយ', zh: '强冷空调、蓝牙、倒车影像' },
        },
      ],
      included: [
        {
          label: { en: 'Fleet Security', km: 'ប្រព័ន្ធសុវត្ថិភាព', zh: '安全定位' },
          value: { en: 'TrackSolid Pro GPS Active', km: 'បំពាក់ TrackSolid Pro GPS', zh: 'TrackSolid Pro 实时 GPS' },
        },
        {
          label: { en: 'Emergency Kit', km: 'ឧបករណ៍បម្រុង', zh: '随车工具' },
          value: { en: 'Spare Tire & Jack Set', km: 'កង់សាគួរ និងដូចលើករថយន្ត', zh: '全尺寸备胎与换胎工具' },
        },
      ],
    },
  },
  {
    slug: 'toyota-camry-hybrid',
    plate: 'PP 2CA-9104',
    category: 'sedan',
    year: 2020,
    image: '/images/toyota-camry.jpg',
    photos: blackAndWhitePhotos('toyota-camry'),
    dailyRate: 50,
    monthlyRate: 550,
    seats: 5,
    name: {
      en: 'Toyota Camry Hybrid',
      km: 'Toyota Camry Hybrid',
      zh: '丰田凯美瑞混动 (Camry Hybrid)',
    },
    tagline: {
      en: 'Quiet executive sedan with rear A/C vents and smooth highway comfort for business trips.',
      km: 'រថយន្ត Sedan ប្រណិត ស្ងាត់ល្អ មានម៉ាស៊ីនត្រជាក់ខាងក្រោយ សម្រាប់ការងារធុរកិច្ច និងផ្លូវឆ្ងាយ។',
      zh: '静谧舒适的行政级混动轿车，配备后排独立空调，商务出行首选。',
    },
    transmission: {
      en: 'Automatic',
      km: 'លេខអូតូ',
      zh: '自动挡',
    },
    fuel: {
      en: 'Hybrid Petrol',
      km: 'សាំង Hybrid',
      zh: '油电混合',
    },
    consumption: '4.7 L / 100 km',
    specs: {
      powertrain: [
        {
          label: { en: 'Engine', km: 'ម៉ាស៊ីន', zh: '发动机' },
          value: { en: '2.5L Dynamic Force Hybrid', km: '2.5L Hybrid', zh: '2.5L 混动系统' },
        },
        {
          label: { en: 'Fuel Economy', km: 'កម្រិតស៊ីសាំង', zh: '百公里油耗' },
          value: { en: '4.7 L / 100 km', km: '4.7 លីត្រ / 100 គ.ម', zh: '4.7 升 / 100 公里' },
        },
      ],
      cabin: [
        {
          label: { en: 'Seating', km: 'ចំនួនកៅអី', zh: '座位数' },
          value: { en: '5 Leather Seats, 3 Large Suitcases', km: 'កៅអីស្បែក ៥ និងដាក់វ៉ាលីធំ ៣', zh: '5 座真皮座椅，可放 3 个大行李箱' },
        },
        {
          label: { en: 'Climate & Media', km: 'ម៉ាស៊ីនត្រជាក់ និងអេក្រង់', zh: '空调与多媒体' },
          value: { en: 'Dual-zone A/C, Rear Vents, CarPlay', km: 'ម៉ាស៊ីនត្រជាក់មុខក្រោយ អេក្រង់ CarPlay', zh: '双区空调、后排出风口、CarPlay' },
        },
      ],
      included: [
        {
          label: { en: 'Fleet Security', km: 'ប្រព័ន្ធសុវត្ថិភាព', zh: '安全定位' },
          value: { en: 'TrackSolid Pro GPS Active', km: 'បំពាក់ TrackSolid Pro GPS', zh: 'TrackSolid Pro 实时 GPS' },
        },
        {
          label: { en: 'Safety Assist', km: 'ប្រព័ន្ធជំនួយបើកបរ', zh: '驾驶辅助' },
          value: { en: 'Blind-spot Monitor & 7 Airbags', km: 'សញ្ញាเตือนចំណុចខ្វាក់ និងពោងសុវត្ថិភាព ៧', zh: '盲区监测与 7 安全气囊' },
        },
      ],
    },
  },
  {
    slug: 'lexus-ct200h',
    plate: 'PP 2BV-8821',
    category: 'hatchback',
    year: 2011,
    image: LEXUS_CT200H_PHOTOS[0].src,
    photos: LEXUS_CT200H_PHOTOS,
    dailyRate: null,
    monthlyRate: 550,
    seats: 5,
    name: { en: 'Lexus CT200h', km: 'Lexus CT200h', zh: '雷克萨斯 CT200h' },
    tagline: {
      en: 'Compact hybrid hatchback with a black exterior and red interior.',
      km: 'រថយន្តកូនកាត់ខ្នាតតូច ពណ៌ខ្មៅខាងក្រៅ និងពណ៌ក្រហមខាងក្នុង។',
      zh: '紧凑型油电混合掀背车，配有黑色车身和红色内饰。',
    },
    transmission: { en: 'Automatic', km: 'លេខអូតូ', zh: '自动挡' },
    fuel: { en: 'Hybrid Petrol', km: 'សាំង Hybrid', zh: '油电混合' },
    specs: {
      powertrain: [
        {
          label: { en: 'Fuel Type', km: 'ប្រភេទប្រេង', zh: '燃料类型' },
          value: { en: 'Hybrid Petrol', km: 'សាំង Hybrid', zh: '油电混合' },
        },
        {
          label: { en: 'Transmission', km: 'ប្រអប់លេខ', zh: '变速箱' },
          value: { en: 'Automatic', km: 'លេខអូតូ', zh: '自动挡' },
        },
      ],
      cabin: [
        {
          label: { en: 'Seating', km: 'ចំនួនកៅអី', zh: '座位数' },
          value: { en: '5 seats', km: '៥ កៅអី', zh: '5 座' },
        },
      ],
      included: [],
    },
  },
  {
    slug: 'lexus-rx350',
    plate: 'PP 2AX-3379',
    category: 'suv',
    year: 2018,
    image: '/images/lexus-rx350.jpg',
    photos: blackAndWhitePhotos('lexus-rx350'),
    dailyRate: 65,
    monthlyRate: 750,
    seats: 5,
    name: {
      en: 'Lexus RX 350 AWD',
      km: 'Lexus RX 350 AWD',
      zh: '雷克萨斯 RX 350 四驱 SUV',
    },
    tagline: {
      en: 'High ground clearance luxury crossover built for confident provincial highway travel.',
      km: 'រថយន្ត SUV ប្រណិត បាតខ្ពស់ បើកបរមានទំនុកចិត្តខ្ពស់ទាំងក្នុងក្រុង និងផ្លូវទៅតាមខេត្ត។',
      zh: '高底盘豪华四驱 SUV，兼顾金边商务接待与外省长途舒适自驾。',
    },
    transmission: {
      en: 'Automatic AWD',
      km: 'លេខអូតូ ប៉ុង ២ (AWD)',
      zh: '自动挡 全时四驱',
    },
    fuel: {
      en: 'Petrol V6',
      km: 'សាំង V6',
      zh: '汽油 V6',
    },
    consumption: '9.6 L / 100 km',
    specs: {
      powertrain: [
        {
          label: { en: 'Engine', km: 'ម៉ាស៊ីន', zh: '发动机' },
          value: { en: '3.5L V6 All-Wheel Drive', km: '3.5L V6 ប៉ុង ២', zh: '3.5L V6 四驱驱动' },
        },
        {
          label: { en: 'Fuel Economy', km: 'កម្រិតស៊ីសាំង', zh: '百公里油耗' },
          value: { en: '9.6 L / 100 km', km: '9.6 លីត្រ / 100 គ.ម', zh: '9.6 升 / 100 公里' },
        },
      ],
      cabin: [
        {
          label: { en: 'Seating', km: 'ចំនួនកៅអី', zh: '座位数' },
          value: { en: '5 Ventilated Leather Seats', km: 'កៅអីស្បែកត្រជាក់ ៥ កៅអី', zh: '5 座通风真皮座椅' },
        },
        {
          label: { en: 'Cargo & Access', km: 'ឃ្លុបក្រោយ', zh: '尾门与空间' },
          value: { en: 'Power Tailgate, 4 Suitcases', km: 'ទ្វារក្រោយអូតូ ដាក់វ៉ាលីធំ ៤', zh: '电动尾门，可容纳 4 个大箱' },
        },
      ],
      included: [
        {
          label: { en: 'Fleet Security', km: 'ប្រព័ន្ធសុវត្ថិភាព', zh: '安全定位' },
          value: { en: 'TrackSolid Pro GPS Active', km: 'បំពាក់ TrackSolid Pro GPS', zh: 'TrackSolid Pro 实时 GPS' },
        },
        {
          label: { en: 'Visibility', km: 'ជំនួយចតរថយន្ត', zh: '泊车辅助' },
          value: { en: '360 Parking Sensors & Camera', km: 'សេនស័រជុំវិញ និងកាមេរ៉ាក្រោយ', zh: '前后驻车雷达与高清倒车影像' },
        },
      ],
    },
  },
  {
    slug: 'toyota-highlander',
    plate: 'PP 2BK-7625',
    category: 'suv',
    year: 2019,
    image: '/images/toyota-highlander.jpg',
    photos: blackAndWhitePhotos('toyota-highlander'),
    dailyRate: 60,
    monthlyRate: 680,
    seats: 7,
    name: {
      en: 'Toyota Highlander 7-Seater',
      km: 'Toyota Highlander ៧ កៅអី',
      zh: '丰田汉兰达 7 座 SUV',
    },
    tagline: {
      en: 'Spacious three-row family SUV with generous legroom and strong air conditioning for all rows.',
      km: 'រថយន្តគ្រួសារ ៣ ជួរ ៧ កៅអី ទូលាយ និងម៉ាស៊ីនត្រជាក់គ្រប់ជួរកៅអីសម្រាប់ដំណើរកម្សាន្ត។',
      zh: '宽敞三排 7 座家庭与团队 SUV，三排独立冷气出风口，长途不局促。',
    },
    transmission: {
      en: 'Automatic',
      km: 'លេខអូតូ',
      zh: '自动挡',
    },
    fuel: {
      en: 'Petrol',
      km: 'សាំង',
      zh: '汽油',
    },
    consumption: '9.2 L / 100 km',
    specs: {
      powertrain: [
        {
          label: { en: 'Engine', km: 'ម៉ាស៊ីន', zh: '发动机' },
          value: { en: '2.7L / 3.5L Smooth Automatic', km: 'ម៉ាស៊ីនសាំងកម្លាំងខ្លាំង លេខអូតូ', zh: '平顺自动挡汽油动力' },
        },
        {
          label: { en: 'Fuel Economy', km: 'កម្រិតស៊ីសាំង', zh: '百公里油耗' },
          value: { en: '9.2 L / 100 km', km: '9.2 លីត្រ / 100 គ.ម', zh: '9.2 升 / 100 公里' },
        },
      ],
      cabin: [
        {
          label: { en: 'Seating', km: 'ចំនួនកៅអី', zh: '座位数' },
          value: { en: '7 Seats (Foldable 3rd Row)', km: '៧ កៅអី (បត់កៅអីជួរទី ៣ បាន)', zh: '7 座（第三排可平放扩容）' },
        },
        {
          label: { en: 'Climate', km: 'ម៉ាស៊ីនត្រជាក់', zh: '空调系统' },
          value: { en: 'Tri-zone Ceiling A/C Vents', km: 'ម៉ាស៊ីនត្រជាក់ ៣ តំបន់លើដំបូល', zh: '三区独立顶置冷气出风口' },
        },
      ],
      included: [
        {
          label: { en: 'Fleet Security', km: 'ប្រព័ន្ធសុវត្ថិភាព', zh: '安全定位' },
          value: { en: 'TrackSolid Pro GPS Active', km: 'បំពាក់ TrackSolid Pro GPS', zh: 'TrackSolid Pro 实时 GPS' },
        },
        {
          label: { en: 'Roadside Gear', km: 'ឧបករណ៍បម្រុង', zh: '随车配置' },
          value: { en: 'Full Spare Wheel & USB Chargers', km: 'កង់សាគួរ និងរន្ធសាកថ្ម USB', zh: '全套备胎与多排 USB 充电口' },
        },
      ],
    },
  },
  {
    slug: 'ford-ranger-4x4',
    plate: 'PP 2CD-5190',
    category: 'pickup',
    year: 2021,
    image: '/images/ford-ranger.jpg',
    photos: blackAndWhitePhotos('ford-ranger'),
    dailyRate: 55,
    monthlyRate: 620,
    seats: 5,
    name: {
      en: 'Ford Ranger Double Cab 4x4',
      km: 'Ford Ranger 4x4 កាប៊ីនពីរ',
      zh: '福特游骑侠 (Ford Ranger) 四驱皮卡',
    },
    tagline: {
      en: 'Diesel 4x4 double-cab pickup engineered for project site visits, cargo transport, and rural roads.',
      km: 'រថយន្ត Pickup ម៉ាស៊ូត ប៉ុង ២ រឹងមាំសម្រាប់ចុះការដ្ឋាន ដឹកសម្ភារៈ និងផ្លូវលំបាកតាមខេត្ត។',
      zh: '柴油四驱双排皮卡，强劲耐用，适合工程考察、货物装载及复杂路况。',
    },
    transmission: {
      en: 'Automatic 4WD',
      km: 'លេខអូតូ កាប់ពីតាស់ (4WD)',
      zh: '自动挡 分时四驱',
    },
    fuel: {
      en: 'Diesel Turbo',
      km: 'ម៉ាស៊ូត Turbo',
      zh: '涡轮柴油',
    },
    consumption: '7.8 L / 100 km',
    specs: {
      powertrain: [
        {
          label: { en: 'Engine', km: 'ម៉ាស៊ីន', zh: '发动机' },
          value: { en: '2.0L Bi-Turbo Diesel 4x4', km: '2.0L ម៉ាស៊ូត Bi-Turbo 4x4', zh: '2.0T 柴油四驱' },
        },
        {
          label: { en: 'Fuel Economy', km: 'កម្រិតស៊ីសាំង', zh: '百公里油耗' },
          value: { en: '7.8 L / 100 km', km: '7.8 លីត្រ / 100 គ.ម', zh: '7.8 升 / 100 公里' },
        },
      ],
      cabin: [
        {
          label: { en: 'Seating & Bed', km: 'កៅអី និងទ្រុងក្រោយ', zh: '乘员与货箱' },
          value: { en: '5 Crew Seats + Covered Rear Bed', km: '៥ កៅអី និងទ្រុងដឹកខាងក្រោយ', zh: '5 人双排座舱 + 实用后货箱' },
        },
        {
          label: { en: 'Connectivity', km: 'ប្រព័ន្ធកម្សាន្ត', zh: '车载互联' },
          value: { en: 'Touchscreen, Apple CarPlay, USB', km: 'អេក្រង់ថាច់ Apple CarPlay និង USB', zh: '触控屏、CarPlay、倒车影像' },
        },
      ],
      included: [
        {
          label: { en: 'Fleet Security', km: 'ប្រព័ន្ធសុវត្ថិភាព', zh: '安全定位' },
          value: { en: 'TrackSolid Pro GPS Active', km: 'បំពាក់ TrackSolid Pro GPS', zh: 'TrackSolid Pro 实时 GPS' },
        },
        {
          label: { en: 'Clearance', km: 'កម្ពស់បាតរថយន្ត', zh: '涉水与离地间隙' },
          value: { en: '235 mm Ground Clearance', km: 'កម្ពស់បាត 235 ម.ម សម្រាប់ផ្លូវលំបាក', zh: '235 毫米高离地间隙' },
        },
      ],
    },
  },
  {
    slug: 'hyundai-staria',
    plate: 'PP 2BF-8041',
    category: 'mpv',
    year: 2022,
    image: '/images/hyundai-staria.jpg',
    photos: blackAndWhitePhotos('hyundai-staria'),
    dailyRate: 85,
    monthlyRate: null, // Demonstrates daily-only listing ("daily and monthly rates, where offered")
    seats: 9,
    name: {
      en: 'Hyundai Staria 9-Seater MPV',
      km: 'Hyundai Staria ៩ កៅអី',
      zh: '现代 Staria 9 座商务车',
    },
    tagline: {
      en: 'Panoramic 9-passenger MPV for airport delegations, family tours, and Siem Reap group trips. Offered on daily rate.',
      km: 'រថយន្ត MPV ៩ កៅអី ទំនើបទូលាយសម្រាប់ទទួលភ្ញៀវ និងដំណើរកម្សាន្តជាក្រុម (សម្រាប់ជួលប្រចាំថ្ងៃ)។',
      zh: '全景大空间 9 座豪华商务 MPV，适合机场接送与团队考察（仅按日租提供）。',
    },
    transmission: {
      en: 'Automatic',
      km: 'លេខអូតូ',
      zh: '自动挡',
    },
    fuel: {
      en: 'Diesel',
      km: 'ម៉ាស៊ូត',
      zh: '柴油',
    },
    consumption: '8.4 L / 100 km',
    specs: {
      powertrain: [
        {
          label: { en: 'Engine', km: 'ម៉ាស៊ីន', zh: '发动机' },
          value: { en: '2.2L CRDi Turbo Diesel', km: '2.2L ម៉ាស៊ូត Turbo', zh: '2.2T 柴油动力' },
        },
        {
          label: { en: 'Fuel Economy', km: 'កម្រិតស៊ីសាំង', zh: '百公里油耗' },
          value: { en: '8.4 L / 100 km', km: '8.4 លីត្រ / 100 គ.ម', zh: '8.4 升 / 100 公里' },
        },
      ],
      cabin: [
        {
          label: { en: 'Seating', km: 'ចំនួនកៅអី', zh: '座位数' },
          value: { en: '9 Individual Captain & Bench Seats', km: '៩ កៅអី ទូលាយស្រួលអង្គុយ', zh: '9 座宽适商务座椅布局' },
        },
        {
          label: { en: 'Doors & A/C', km: 'ទ្វារ និងម៉ាស៊ីនត្រជាក់', zh: '车门与冷气' },
          value: { en: 'Dual Sliding Doors, Full Cabin A/C', km: 'ទ្វាររុញសងខាង ម៉ាស៊ីនត្រជាក់ពេញរថយន្ត', zh: '双侧滑门 + 全舱独立冷气' },
        },
      ],
      included: [
        {
          label: { en: 'Fleet Security', km: 'ប្រព័ន្ធសុវត្ថិភាព', zh: '安全定位' },
          value: { en: 'TrackSolid Pro GPS Active', km: 'បំពាក់ TrackSolid Pro GPS', zh: 'TrackSolid Pro 实时 GPS' },
        },
        {
          label: { en: 'Rate Policy', km: 'ប្រភេទតម្លៃជួល', zh: '计费说明' },
          value: { en: 'Daily bookings ($85/day)', km: 'សម្រាប់ជួលប្រចាំថ្ងៃ ($85/ថ្ងៃ)', zh: '仅按日计费 ($85/天)' },
        },
      ],
    },
  },
]

const offsetDateString = (daysOffset: number): string => {
  const d = new Date()
  d.setHours(12, 0, 0, 0)
  d.setDate(d.getDate() + daysOffset)
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

const buildSeedRentals = (): StaffRentalRecord[] => [
  {
    id: 'RNT-1042',
    carSlug: 'lexus-rx350',
    carName: 'Lexus RX 350 AWD',
    plate: 'PP 2AX-3379',
    customerName: 'Sokha Vann',
    customerTelegram: '@sokhavann_kh',
    customerPhone: '+855 12 409 821',
    startDate: offsetDateString(-5),
    returnDate: offsetDateString(-1), // Overdue by 1 day
    amountUsd: 260,
    paymentStatus: 'paid',
    returnedAt: null,
    notes: 'Siem Reap business trip, messaged on Telegram at 09:00',
  },
  {
    id: 'RNT-1045',
    carSlug: 'toyota-camry-hybrid',
    carName: 'Toyota Camry Hybrid',
    plate: 'PP 2CA-9104',
    customerName: 'Mei Lin Tan',
    customerTelegram: '@meilintan_sg',
    customerPhone: '+855 96 318 4402',
    startDate: offsetDateString(-3),
    returnDate: offsetDateString(1), // Due tomorrow (Due Soon)
    amountUsd: 200,
    paymentStatus: 'paid',
    returnedAt: null,
    notes: 'Passport copy + $500 contract deposit on file',
  },
  {
    id: 'RNT-1046',
    carSlug: 'ford-ranger-4x4',
    carName: 'Ford Ranger Double Cab 4x4',
    plate: 'PP 2CD-5190',
    customerName: 'Piseth Meas',
    customerTelegram: '@piseth_civil',
    customerPhone: '+855 17 902 514',
    startDate: offsetDateString(-28),
    returnDate: offsetDateString(2), // Due in 2 days (Due Soon)
    amountUsd: 620,
    paymentStatus: 'paid',
    returnedAt: null,
    notes: '30-day monthly package for Kampot site inspection',
  },
  {
    id: 'RNT-1048',
    carSlug: 'toyota-highlander',
    carName: 'Toyota Highlander 7-Seater',
    plate: 'PP 2BK-7625',
    customerName: 'David Lindqvist',
    customerTelegram: '@dlindqvist',
    customerPhone: '+855 89 653 118',
    startDate: offsetDateString(-4),
    returnDate: offsetDateString(26), // Active monthly rental
    amountUsd: 680,
    paymentStatus: 'paid',
    returnedAt: null,
    notes: 'Monthly expat family contract, full upfront ABA transfer',
  },
  {
    id: 'RNT-1039',
    carSlug: 'toyota-prius',
    carName: 'Toyota Prius Hybrid',
    plate: 'PP 2BS-4812',
    customerName: 'Sreyneang Keo',
    customerTelegram: '@sreyneang_k',
    customerPhone: '+855 10 552 790',
    startDate: offsetDateString(-10),
    returnDate: offsetDateString(-3),
    amountUsd: 245,
    paymentStatus: 'paid',
    returnedAt: offsetDateString(-3),
    notes: 'Returned clean with matching full fuel tank',
  },
]

const STORAGE_KEY = 'clc-staff-rentals-v1'

export const useFleet = () => {
  const vehicles = useState<VehicleItem[]>('clc-vehicles', () => FLEET_DATA)
  const rentals = useState<StaffRentalRecord[]>('clc-rentals', () => buildSeedRentals())
  const initialized = useState<boolean>('clc-rentals-init', () => false)

  const initRentals = () => {
    if (!import.meta.client || initialized.value) return
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as StaffRentalRecord[]
        if (Array.isArray(parsed) && parsed.length > 0) {
          rentals.value = parsed
        }
      } catch {
        // Keep seeded defaults if storage JSON is malformed
      }
    }
    initialized.value = true
  }

  const persistRentals = () => {
    if (import.meta.client) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rentals.value))
    }
  }

  const getDaysUntilReturn = (returnDate: string): number => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const [y, m, d] = returnDate.split('-').map(Number)
    const target = new Date(y, (m || 1) - 1, d || 1)
    target.setHours(0, 0, 0, 0)
    return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
  }

  const computeStatus = (record: StaffRentalRecord): ComputedRentalStatus => {
    if (record.returnedAt) return 'returned'
    const diff = getDaysUntilReturn(record.returnDate)
    if (diff < 0) return 'overdue'
    if (diff <= 2) return 'due_soon'
    return 'active'
  }

  const getActiveRentalForCar = (slug: string): StaffRentalRecord | undefined => {
    return rentals.value.find((r) => r.carSlug === slug && !r.returnedAt)
  }

  const markAsReturned = (rentalId: string) => {
    const todayStr = offsetDateString(0)
    rentals.value = rentals.value.map((r) =>
      r.id === rentalId ? { ...r, returnedAt: todayStr } : r
    )
    persistRentals()
  }

  const addRental = (payload: {
    carSlug: string
    customerName: string
    customerTelegram: string
    customerPhone: string
    startDate: string
    returnDate: string
    amountUsd: number
    paymentStatus: PaymentStatus
    notes?: string
  }) => {
    const car = vehicles.value.find((v) => v.slug === payload.carSlug)
    if (!car) return
    const nextNum = 1050 + rentals.value.length
    const newRecord: StaffRentalRecord = {
      id: `RNT-${nextNum}`,
      carSlug: car.slug,
      carName: car.name.en,
      plate: car.plate,
      customerName: payload.customerName.trim(),
      customerTelegram: payload.customerTelegram.trim() || '@customer',
      customerPhone: payload.customerPhone.trim(),
      startDate: payload.startDate,
      returnDate: payload.returnDate,
      amountUsd: Number(payload.amountUsd) || (car.dailyRate ?? car.monthlyRate ?? 0),
      paymentStatus: payload.paymentStatus,
      returnedAt: null,
      notes: payload.notes?.trim() || '',
    }
    rentals.value = [newRecord, ...rentals.value]
    persistRentals()
  }

  const resetDemoRentals = () => {
    rentals.value = buildSeedRentals()
    persistRentals()
  }

  return {
    vehicles,
    rentals,
    initRentals,
    getDaysUntilReturn,
    computeStatus,
    getActiveRentalForCar,
    markAsReturned,
    addRental,
    resetDemoRentals,
    offsetDateString,
  }
}
