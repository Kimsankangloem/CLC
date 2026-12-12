export type LocaleCode = 'en' | 'km' | 'zh'

export interface LocaleStrings {
  brandName: string
  brandTag: string
  nav: {
    cars: string
    terms: string
    faq: string
    staff: string
    telegramCta: string
  }
  hero: {
    eyebrow: string
    headline: string
    subtext: string
    primaryCta: string
    secondaryCta: string
  }
  catalog: {
    heading: string
    subheading: string
    searchLabel: string
    searchPlaceholder: string
    filters: {
      all: string
      sedan: string
      hatchback: string
      suv: string
      mpv: string
      pickup: string
    }
    perDay: string
    perMonth: string
    dailyOnly: string
    availableNow: string
    nextAvailable: string
    seats: string
    viewDetails: string
    emptyTitle: string
    emptyReset: string
  }
  howToRent: {
    heading: string
    subheading: string
    steps: Array<{
      title: string
      body: string
    }>
  }
  conditionsBento: {
    heading: string
    subheading: string
    paymentTitle: string
    paymentBody: string
    paymentHighlight: string
    contractTitle: string
    contractBody: string
    gpsTitle: string
    gpsBody: string
    returnTitle: string
    returnBody: string
    readFullTerms: string
  }
  faq: {
    heading: string
    subheading: string
    items: Array<{
      q: string
      a: string
    }>
  }
  staff: {
    title: string
    subtitle: string
    resetDemo: string
    recordRental: string
    kpis: {
      overdueReturns: string
      dueWithin48h: string
      outOnRent: string
      availableInYard: string
    }
    tabs: {
      awaitingReturn: string
      overdue: string
      dueSoon: string
      active: string
      returnedHistory: string
    }
    searchLabel: string
    searchPlaceholder: string
    table: {
      vehiclePlate: string
      customer: string
      rentalDates: string
      payment: string
      returnStatus: string
      actions: string
      start: string
      due: string
      returned: string
      paid: string
      pending: string
      reminder: string
      markReturned: string
      completed: string
    }
    emptyTitle: string
    emptyBody: string
    modal: {
      title: string
      subtitle: string
      close: string
      assignedVehicle: string
      currentlyOut: string
      inYard: string
      perDay: string
      perMonth: string
      customerName: string
      phoneNumber: string
      telegramHandle: string
      rentalStart: string
      returnDate: string
      rentalAmount: string
      paymentStatus: string
      paidInFull: string
      pendingVerification: string
      notes: string
      cancel: string
      save: string
    }
    reminder: {
      title: string
      recipient: string
      copied: string
      copy: string
      openTelegram: string
      overdueMessage: string
      dueMessage: string
    }
    status: {
      overdue: string
      dueToday: string
      dueIn: string
      active: string
      returned: string
    }
    errors: {
      selectVehicle: string
      customerDetails: string
      invalidReturnDate: string
    }
  }
  detail: {
    backToCatalog: string
    vehiclePhotos: string
    vehicleColors: string
    colors: {
      black: string
      white: string
    }
    dailyRate: string
    monthlyRate: string
    notOffered: string
    upfrontNote: string
    estimatorTitle: string
    rentalModeDay: string
    rentalModeMonth: string
    durationDays: string
    durationMonths: string
    estimatedTotal: string
    bookViaTelegram: string
    requestModalOpen: string
    specsHeading: string
    groupPowertrain: string
    groupCabin: string
    groupIncluded: string
    conditionsHeading: string
    paymentRule: string
    contractRule: string
    returnRule: string
    requestDrawerTitle: string
    requestDrawerSub: string
    fieldName: string
    fieldPhone: string
    fieldStartDate: string
    fieldReturnDate: string
    fieldNotes: string
    submitRequest: string
    requestSentTitle: string
    requestSentBody: string
    openTelegramNow: string
    closeModal: string
  }
  termsPage: {
    heading: string
    subheading: string
    paymentHeading: string
    paymentItems: string[]
    documentsHeading: string
    documentsItems: string[]
    contractHeading: string
    contractItems: string[]
    returnHeading: string
    returnItems: string[]
    ctaHeading: string
    ctaSub: string
  }
  footer: {
    summary: string
    address: string
    hours: string
    linksHeading: string
    contactHeading: string
    telegramHandle: string
    phoneLabel: string
    rights: string
  }
}

const translations: Record<LocaleCode, LocaleStrings> = {
  en: {
    brandName: 'CLC Auto',
    brandTag: 'Car Rental Phnom Penh',
    nav: {
      cars: 'Vehicles',
      terms: 'Rental Terms',
      faq: 'Common Questions',
      staff: 'Staff Portal',
      telegramCta: 'Book via Telegram',
    },
    hero: {
      eyebrow: 'CLC AUTO CAR RENTAL',
      headline: 'Clear daily and monthly car rates across Cambodia.',
      subtext: 'Check real prices, upfront payment terms, and live vehicle availability before messaging our team.',
      primaryCta: 'Browse Cars',
      secondaryCta: 'Rental Terms',
    },
    catalog: {
      heading: 'Available Fleet & Published Rates',
      subheading: 'Choose a vehicle category to compare daily and monthly pricing. Full rental payment is collected at pickup.',
      searchLabel: 'Search cars',
      searchPlaceholder: 'Search by model, category, or plate...',
      filters: {
        all: 'All Vehicles',
        sedan: 'Sedan',
        hatchback: 'Hatchback',
        suv: 'SUV',
        mpv: 'MPV / Van',
        pickup: 'Pickup 4x4',
      },
      perDay: '/ day',
      perMonth: '/ month',
      dailyOnly: 'Daily rental only',
      availableNow: 'Available now',
      nextAvailable: 'Due back',
      seats: 'seats',
      viewDetails: 'View Rates & Specs',
      emptyTitle: 'No vehicles match this category right now.',
      emptyReset: 'Show all vehicles',
    },
    howToRent: {
      heading: 'Rent a Car in Three Straightforward Actions',
      subheading: 'We keep paperwork clear and pickup fast at our Phnom Penh yard.',
      steps: [
        {
          title: 'Choose Your Vehicle',
          body: 'Filter by Sedan, SUV, Pickup, or MPV, then check the published daily or monthly rate and return schedule.',
        },
        {
          title: 'Confirm on Telegram',
          body: 'Send your preferred pickup date, return date, and valid driver license or passport photo to CLC staff.',
        },
        {
          title: 'Sign Contract & Pay',
          body: 'Review the printed rental contract at handover, pay the full rental amount upfront, and drive away.',
        },
      ],
    },
    conditionsBento: {
      heading: 'Transparent Rental Conditions',
      subheading: 'Everything you need to know before signing your rental agreement.',
      paymentTitle: 'Full Rental Paid at Pickup',
      paymentBody: 'Customers pay 100% of the agreed daily or monthly rental fee when receiving the vehicle keys. No hidden booking surcharges.',
      paymentHighlight: 'Example: Toyota Prius at $35/day or $350/month',
      contractTitle: 'Signed Written Contract',
      contractBody: 'Every vehicle handover includes an inspection checklist, fuel level record, and signed CLC rental agreement.',
      gpsTitle: 'TrackSolid Pro GPS Security',
      gpsBody: 'All CLC vehicles are equipped with active GPS fleet security for roadside recovery and theft protection across Cambodia.',
      returnTitle: 'Telegram Support & Easy Return',
      returnBody: 'Return the vehicle on the agreed date with matching fuel level. Message our staff on Telegram anytime to extend.',
      readFullTerms: 'Read Full Rental Conditions',
    },
    faq: {
      heading: 'Answers to Common Questions',
      subheading: 'Quick answers to the questions customers ask our staff most often.',
      items: [
        {
          q: 'When do I pay for the rental?',
          a: 'Customers pay the full rental amount upfront when picking up the car and signing the rental contract. Cash (USD) and local bank transfer (ABA / KHQR) are accepted.',
        },
        {
          q: 'How much does a Toyota Prius cost per day or per month?',
          a: 'Our Toyota Prius rents for $35 per day or $350 per month. Monthly rates offer substantial savings for stays of 30 days or longer.',
        },
        {
          q: 'What documents are required to rent a car?',
          a: 'You need a valid Cambodian or international driving license, a passport or Cambodian National ID, and a refundable security deposit recorded in the signed contract.',
        },
        {
          q: 'Can I drive the car outside Phnom Penh to provinces?',
          a: 'Yes. All rentals permit provincial travel across Cambodia on paved roads. Every car includes active GPS security for safety and roadside support.',
        },
        {
          q: 'What happens if I need to extend my return date?',
          a: 'Message CLC staff on Telegram at least 24 hours before your agreed return date so we can check schedule availability and confirm the extension payment.',
        },
      ],
    },
    staff: {
      title: 'Staff Rental Dashboard',
      subtitle: 'Track assigned vehicles, return dates, payment status, and returned cars. Updates sync with the customer catalog.',
      resetDemo: 'Reset Demo Data',
      recordRental: 'Record New Rental',
      kpis: {
        overdueReturns: 'Overdue Returns',
        dueWithin48h: 'Due Within 48h',
        outOnRent: 'Total Out on Rent',
        availableInYard: 'Available in Yard',
      },
      tabs: {
        awaitingReturn: 'Awaiting Return',
        overdue: 'Overdue',
        dueSoon: 'Due Soon',
        active: 'Active',
        returnedHistory: 'Returned History',
      },
      searchLabel: 'Search rentals',
      searchPlaceholder: 'Search car, plate, customer...',
      table: {
        vehiclePlate: 'Vehicle & Plate',
        customer: 'Customer',
        rentalDates: 'Rental Dates',
        payment: 'Payment',
        returnStatus: 'Return Status',
        actions: 'Actions',
        start: 'Start:',
        due: 'Due:',
        returned: 'Returned:',
        paid: 'Paid in Full',
        pending: 'Pending',
        reminder: 'Reminder',
        markReturned: 'Mark Returned',
        completed: 'Completed',
      },
      emptyTitle: 'No rental records in this view.',
      emptyBody: 'All vehicles may be checked back into the Phnom Penh yard, or try clearing your search filter.',
      modal: {
        title: 'Record Assigned Rental',
        subtitle: 'Assign a vehicle, log the agreed return date, and confirm upfront payment.',
        close: 'Close modal',
        assignedVehicle: 'Assigned Vehicle',
        currentlyOut: 'Currently Out',
        inYard: 'In Yard',
        perDay: 'per day',
        perMonth: 'per month',
        customerName: 'Customer Name',
        phoneNumber: 'Phone Number',
        telegramHandle: 'Telegram Handle',
        rentalStart: 'Rental Start Date',
        returnDate: 'Agreed Return Date',
        rentalAmount: 'Total Rental Amount (USD)',
        paymentStatus: 'Upfront Payment Status',
        paidInFull: 'Paid in Full (100%)',
        pendingVerification: 'Pending Verification',
        notes: 'Contract / Deposit Notes',
        cancel: 'Cancel',
        save: 'Save Rental Record',
      },
      reminder: {
        title: 'Telegram Return Reminder',
        recipient: 'Recipient',
        copied: 'Copied',
        copy: 'Copy Message',
        openTelegram: 'Open in Telegram',
        overdueMessage: 'Hello {name}, this is CLC Auto Car Rental. Your rented {car} ({plate}) was scheduled for return on {date}. Please let us know your return arrival time or message us to arrange an extension.',
        dueMessage: 'Hello {name}, friendly reminder from CLC Auto Car Rental: your rented {car} ({plate}) is scheduled for return on {date} before 18:00 with matching fuel level. Reply here if you need to extend your rental.',
      },
      status: {
        overdue: '{days}d overdue',
        dueToday: 'Due Today',
        dueIn: 'Due in {days}d',
        active: 'Active ({days}d left)',
        returned: 'Returned',
      },
      errors: {
        selectVehicle: 'Select a vehicle to assign.',
        customerDetails: 'Enter customer name and phone number.',
        invalidReturnDate: 'Agreed return date cannot be earlier than start date.',
      },
    },
    detail: {
      backToCatalog: 'Back to Vehicles',
      vehiclePhotos: 'Vehicle photos',
      vehicleColors: 'Vehicle colors',
      colors: { black: 'Black', white: 'White' },
      dailyRate: 'Daily Rate',
      monthlyRate: 'Monthly Rate (30 Days)',
      notOffered: 'Daily rate only',
      upfrontNote: 'Full rental amount is paid upfront upon signing the contract.',
      estimatorTitle: 'Calculate Your Rental Total',
      rentalModeDay: 'Daily Rental',
      rentalModeMonth: 'Monthly Plan',
      durationDays: 'Number of days',
      durationMonths: 'Number of months',
      estimatedTotal: 'Upfront Total at Pickup',
      bookViaTelegram: 'Book via Telegram',
      requestModalOpen: 'Send Booking Request',
      specsHeading: 'Vehicle Specifications',
      groupPowertrain: 'Engine & Economy',
      groupCabin: 'Cabin & Capacity',
      groupIncluded: 'Safety & Included Gear',
      conditionsHeading: 'Key Rental & Return Rules',
      paymentRule: '100% of the agreed rental fee is paid when collecting the car.',
      contractRule: 'Vehicle condition, deposit, and responsibility terms are recorded in the signed CLC contract.',
      returnRule: 'Return to CLC Phnom Penh office by the agreed date and time with the same fuel level.',
      requestDrawerTitle: 'Submit a Rental Request',
      requestDrawerSub: 'Fill in your dates below to generate a pre-filled booking summary for CLC staff.',
      fieldName: 'Full Name',
      fieldPhone: 'Phone or Telegram (@username)',
      fieldStartDate: 'Pickup Date',
      fieldReturnDate: 'Return Date',
      fieldNotes: 'Notes (Optional)',
      submitRequest: 'Prepare Booking Summary',
      requestSentTitle: 'Booking Request Ready',
      requestSentBody: 'Your request details have been recorded locally. Open Telegram to send this summary directly to our rental desk.',
      openTelegramNow: 'Book via Telegram',
      closeModal: 'Close',
    },
    termsPage: {
      heading: 'Rental Terms, Payment & Return Guide',
      subheading: 'Published policies for CLC Auto Car Rental customers so you know every requirement before arrival.',
      paymentHeading: 'Payment & Pricing Requirements',
      paymentItems: [
        'Full upfront payment: Customers pay the entire agreed rental fee at handover before driving away.',
        'Daily vs. monthly rates: Monthly packages cover 30 consecutive days (for example, $350/month vs. $35/day on Toyota Prius).',
        'Accepted methods: USD cash and instant KHQR / ABA bank transfer at our office.',
        'Fuel & tolls: Vehicles are handed over with a recorded fuel gauge level and must be returned at the same level.',
      ],
      documentsHeading: 'Required Identification & Deposit',
      documentsItems: [
        'Valid driver license eligible for driving in Cambodia.',
        'Original passport (with valid visa) or Cambodian National ID card for verification.',
        'Security deposit or collateral item as recorded directly in your signed rental contract.',
      ],
      contractHeading: 'Rental Contract & Vehicle Care',
      contractItems: [
        'Joint walk-around inspection: Existing scratches, tire condition, and mileage are recorded on the contract before departure.',
        'GPS tracking: Vehicles operate with TrackSolid Pro GPS units. Tampering with GPS hardware is strictly prohibited.',
        'Damage & repairs: Renters are responsible for vehicle damage during the rental period according to the signed CLC rental contract clauses.',
      ],
      returnHeading: 'Return Instructions & Late Policy',
      returnItems: [
        'Return the car to the CLC Auto yard on or before the agreed return date and hour written on your contract.',
        'Staff inspect the exterior, interior cleanliness, and fuel gauge immediately upon return.',
        'Need extra days? Message CLC on Telegram at least 24 hours ahead so staff can update your return schedule.',
      ],
      ctaHeading: 'Ready to check availability?',
      ctaSub: 'Browse our current fleet or message our Phnom Penh desk directly on Telegram.',
    },
    footer: {
      summary: 'Simple, transparent daily and monthly car rentals in Phnom Penh with clear contract terms and responsive Telegram support.',
      address: 'St. 2004 (Maiyda), Sen Sok, Phnom Penh, Cambodia',
      hours: 'Open Monday - Sunday, 07:30 - 18:30',
      linksHeading: 'Quick Navigation',
      contactHeading: 'Rental Desk',
      telegramHandle: 'Telegram: @CLCAutoRental',
      phoneLabel: 'Phone: +855 12 847 390',
      rights: 'CLC Auto Car Rental. All published rates in USD.',
    },
  },
  km: {
    brandName: 'CLC Auto',
    brandTag: 'សេវាជួលរថយន្ត ភ្នំពេញ',
    nav: {
      cars: 'រថយន្តទាំងអស់',
      terms: 'លក្ខខណ្ឌជួល',
      faq: 'សំណួរញឹកញាប់',
      staff: 'ផ្នែកបុគ្គលិក',
      telegramCta: 'កក់តាម Telegram',
    },
    hero: {
      eyebrow: 'CLC AUTO សេវាជួលរថយន្ត',
      headline: 'តម្លៃជួលរថយន្តប្រចាំថ្ងៃ និងប្រចាំខែច្បាស់លាស់។',
      subtext: 'ពិនិត្យតម្លៃរថយន្ត លក្ខខណ្ឌបង់ប្រាក់ និងរថយន្តទំនេរ មុនពេលទាក់ទងក្រុមការងារយើង។',
      primaryCta: 'មើលរថយន្ត',
      secondaryCta: 'លក្ខខណ្ឌជួល',
    },
    catalog: {
      heading: 'បញ្ជីរថយន្ត និងតម្លៃជួលផ្លូវការ',
      subheading: 'ជ្រើសរើសប្រភេទរថយន្តដើម្បីប្រៀបធៀបតម្លៃថ្ងៃ និងខែ។ អតិថិជនត្រូវបង់ប្រាក់ថ្លៃជួលសរុបនៅពេលទទួលរថយន្ត។',
      searchLabel: 'ស្វែងរករថយន្ត',
      searchPlaceholder: 'ស្វែងរកតាមម៉ូដែល ប្រភេទ ឬស្លាកលេខ...',
      filters: {
        all: 'ទាំងអស់',
        sedan: 'រថយន្ត Sedan',
        hatchback: 'រថយន្ត Hatchback',
        suv: 'រថយន្ត SUV',
        mpv: 'រថយន្ត MPV',
        pickup: 'រថយន្ត Pickup',
      },
      perDay: '/ ថ្ងៃ',
      perMonth: '/ ខែ',
      dailyOnly: 'សម្រាប់ជួលប្រចាំថ្ងៃប៉ុណ្ណោះ',
      availableNow: 'ទំនេរឥឡូវនេះ',
      nextAvailable: 'ថ្ងៃត្រូវសងវិញ',
      seats: 'កៅអី',
      viewDetails: 'មើលតម្លៃ និងព័ត៌មានលម្អិត',
      emptyTitle: 'មិនមានរថយន្តក្នុងប្រភេទនេះទេ។',
      emptyReset: 'បង្ហាញរថយន្តទាំងអស់',
    },
    howToRent: {
      heading: 'របៀបជួលរថយន្តងាយស្រួល ៣ ជំហាន',
      subheading: 'ឯកសារច្បាស់លាស់ និងទទួលរថយន្តបានរហ័សនៅការិយាល័យភ្នំពេញ។',
      steps: [
        {
          title: 'ជ្រើសរើសប្រភេទរថយន្ត',
          body: 'ជ្រើសរើស Sedan, SUV, Pickup ឬ MPV រួចពិនិត្យតម្លៃជួលប្រចាំថ្ងៃ ឬប្រចាំខែ។',
        },
        {
          title: 'បញ្ជាក់ការកក់តាម Telegram',
          body: 'ផ្ញើកាលបរិច្ឆេទទទួល និងសងរថយន្ត រួមជាមួយប័ណ្ណបើកបរ និងអត្តសញ្ញាណប័ណ្ណ ឬលិខិតឆ្លងដែន។',
        },
        {
          title: 'ចុះកិច្ចសន្យា និងបង់ប្រាក់',
          body: 'ពិនិត្យកិច្ចសន្យាជួលរថយន្ត បង់ប្រាក់ថ្លៃជួលសរុបនៅពេលទទួលសោ ហើយអាចបើកបរបានភ្លាម។',
        },
      ],
    },
    conditionsBento: {
      heading: 'លក្ខខណ្ឌជួលរថយន្តសំខាន់ៗ',
      subheading: 'ព័ត៌មានសំខាន់ដែលអតិថិជនគួរដឹងមុនពេលចុះកិច្ចសន្យា។',
      paymentTitle: 'បង់ប្រាក់ថ្លៃជួលសរុបពេលទទួលរថយន្ត',
      paymentBody: 'អតិថិជនត្រូវបង់ប្រាក់ថ្លៃជួល ១០០% ទៅតាមចំនួនថ្ងៃ ឬខែដែលបានព្រមព្រៀងនៅពេលទទួលរថយន្ត។',
      paymentHighlight: 'ឧទាហរណ៍៖ Toyota Prius តម្លៃ $35/ថ្ងៃ ឬ $350/ខែ',
      contractTitle: 'កិច្ចសន្យាជួលលាយលក្ខណ៍អក្សរ',
      contractBody: 'រាល់ការប្រគល់រថយន្តមានការត្រួតពិនិត្យស្ថានភាពរថយន្ត កម្រិតសាំង និងកិច្ចសន្យា CLC ច្បាស់លាស់។',
      gpsTitle: 'ប្រព័ន្ធសុវត្ថិភាព GPS TrackSolid Pro',
      gpsBody: 'រថយន្តទាំងអស់បំពាក់ប្រព័ន្ធ GPS ដើម្បីការពារសុវត្ថិភាព និងជំនួយពេលមានបញ្ហាតាមផ្លូវ។',
      returnTitle: 'ទំនាក់ទំនងតាម Telegram និងការសងរថយន្ត',
      returnBody: 'សូមសងរថយន្តតាមកាលបរិច្ឆេទកំណត់ និងកម្រិតសាំងដូចដើម។ អាចទាក់ទងបុគ្គលិកតាម Telegram ដើម្បីបន្តថ្ងៃជួល។',
      readFullTerms: 'អានលក្ខខណ្ឌជួលលម្អិត',
    },
    faq: {
      heading: 'ចម្លើយសម្រាប់សំណួរញឹកញាប់',
      subheading: 'ព័ត៌មានរហ័សសម្រាប់សំណួរដែលអតិថិជនតែងតែសួរមកកាន់បុគ្គលិក។',
      items: [
        {
          q: 'តើខ្ញុំត្រូវបង់ប្រាក់ថ្លៃជួលនៅពេលណា?',
          a: 'អតិថិជនត្រូវបង់ប្រាក់ថ្លៃជួលសរុបទាំងអស់នៅពេលទទួលរថយន្ត និងចុះហត្ថលេខាលើកិច្ចសន្យា។ យើងទទួលទាំងសាច់ប្រាក់ (USD) និងការផ្ទេរតាម ABA / KHQR។',
        },
        {
          q: 'តើរថយន្ត Toyota Prius មានតម្លៃប៉ុន្មានក្នុងមួយថ្ងៃ ឬមួយខែ?',
          a: 'រថយន្ត Toyota Prius មានតម្លៃ $35 ក្នុងមួយថ្ងៃ ឬ $350 ក្នុងមួយខែ (៣០ ថ្ងៃ) ដែលជួយសន្សំសំចៃខ្ពស់សម្រាប់ការប្រើប្រាស់រយៈពេលវែង។',
        },
        {
          q: 'តើត្រូវការឯកសារអ្វីខ្លះដើម្បីជួលរថយន្ត?',
          a: 'ត្រូវមានប័ណ្ណបើកបរដែលមានសុពលភាព អត្តសញ្ញាណប័ណ្ណសញ្ជាតិខ្មែរ ឬលិខិតឆ្លងដែន និងប្រាក់កក់ធានាទៅតាមកិច្ចសន្យាជួល។',
        },
        {
          q: 'តើអាចបើកបររថយន្តទៅតាមបណ្តាខេត្តបានដែរឬទេ?',
          a: 'បាទ/ចាស អាចបើកបរទៅគ្រប់ខេត្តក្រុងក្នុងប្រទេសកម្ពុជា។ រថយន្តគ្រប់គ្រឿងមានបំពាក់ GPS សម្រាប់សុវត្ថិភាព។',
        },
        {
          q: 'ប្រសិនបើចង់បន្តថ្ងៃជួល តើត្រូវធ្វើដូចម្តេច?',
          a: 'សូមផ្ញើសារមកកាន់បុគ្គលិក CLC តាម Telegram យ៉ាងហោចណាស់ ២៤ ម៉ោងមុនថ្ងៃត្រូវសងរថយន្ត ដើម្បីបញ្ជាក់កាលវិភាគ និងបង់ប្រាក់បន្ថែម។',
        },
      ],
    },
    staff: {
      title: 'ផ្ទាំងគ្រប់គ្រងការជួលរថយន្ត',
      subtitle: 'តាមដានរថយន្តដែលបានជួល កាលបរិច្ឆេទប្រគល់ ស្ថានភាពទូទាត់ និងរថយន្តដែលបានប្រគល់។ ព័ត៌មានធ្វើបច្ចុប្បន្នភាពជាមួយបញ្ជីរថយន្តអតិថិជន។',
      resetDemo: 'កំណត់ទិន្នន័យសាកល្បងឡើងវិញ',
      recordRental: 'កត់ត្រាការជួលថ្មី',
      kpis: {
        overdueReturns: 'ការប្រគល់រថយន្តហួសកំណត់',
        dueWithin48h: 'ដល់កំណត់ក្នុង ៤៨ ម៉ោង',
        outOnRent: 'រថយន្តកំពុងជួលសរុប',
        availableInYard: 'រថយន្តទំនេរនៅទីតាំង',
      },
      tabs: {
        awaitingReturn: 'រង់ចាំប្រគល់',
        overdue: 'ហួសកំណត់',
        dueSoon: 'ជិតដល់កំណត់',
        active: 'កំពុងជួល',
        returnedHistory: 'ប្រវត្តិប្រគល់រថយន្ត',
      },
      searchLabel: 'ស្វែងរកការជួល',
      searchPlaceholder: 'ស្វែងរករថយន្ត ស្លាកលេខ ឬអតិថិជន...',
      table: {
        vehiclePlate: 'រថយន្ត និងស្លាកលេខ',
        customer: 'អតិថិជន',
        rentalDates: 'កាលបរិច្ឆេទជួល',
        payment: 'ការទូទាត់',
        returnStatus: 'ស្ថានភាពប្រគល់',
        actions: 'សកម្មភាព',
        start: 'ចាប់ផ្តើម៖',
        due: 'ត្រូវប្រគល់៖',
        returned: 'បានប្រគល់៖',
        paid: 'បានទូទាត់ពេញ',
        pending: 'កំពុងរង់ចាំ',
        reminder: 'សាររំលឹក',
        markReturned: 'កត់ត្រាថាបានប្រគល់',
        completed: 'រួចរាល់',
      },
      emptyTitle: 'មិនមានកំណត់ត្រាជួលក្នុងផ្ទាំងនេះទេ។',
      emptyBody: 'រថយន្តទាំងអស់អាចបានប្រគល់ត្រឡប់មកទីតាំងភ្នំពេញហើយ ឬសូមលុបពាក្យស្វែងរកដើម្បីពិនិត្យម្ដងទៀត។',
      modal: {
        title: 'កត់ត្រាការជួលរថយន្ត',
        subtitle: 'ជ្រើសរើសរថយន្ត កត់ត្រាថ្ងៃប្រគល់ និងបញ្ជាក់ការទូទាត់ជាមុន។',
        close: 'បិទផ្ទាំង',
        assignedVehicle: 'រថយន្តដែលបានកំណត់',
        currentlyOut: 'កំពុងជួល',
        inYard: 'ទំនេរនៅទីតាំង',
        perDay: 'ក្នុងមួយថ្ងៃ',
        perMonth: 'ក្នុងមួយខែ',
        customerName: 'ឈ្មោះអតិថិជន',
        phoneNumber: 'លេខទូរស័ព្ទ',
        telegramHandle: 'គណនី Telegram',
        rentalStart: 'ថ្ងៃចាប់ផ្តើមជួល',
        returnDate: 'ថ្ងៃត្រូវប្រគល់តាមកិច្ចព្រមព្រៀង',
        rentalAmount: 'តម្លៃជួលសរុប (ដុល្លារ)',
        paymentStatus: 'ស្ថានភាពបង់ប្រាក់ជាមុន',
        paidInFull: 'បានបង់ពេញ (១០០%)',
        pendingVerification: 'កំពុងរង់ចាំការផ្ទៀងផ្ទាត់',
        notes: 'កំណត់ចំណាំកិច្ចសន្យា / ប្រាក់កក់',
        cancel: 'បោះបង់',
        save: 'រក្សាទុកកំណត់ត្រាជួល',
      },
      reminder: {
        title: 'សាររំលឹកប្រគល់រថយន្តតាម Telegram',
        recipient: 'អ្នកទទួល',
        copied: 'បានចម្លង',
        copy: 'ចម្លងសារ',
        openTelegram: 'បើកក្នុង Telegram',
        overdueMessage: 'សួស្តី {name} នេះជាសារពី CLC Auto Car Rental។ រថយន្ត {car} ({plate}) ដែលអ្នកបានជួល ត្រូវប្រគល់នៅថ្ងៃទី {date}។ សូមប្រាប់យើងអំពីម៉ោងដែលអ្នកនឹងមកប្រគល់ ឬផ្ញើសារមកយើងដើម្បីរៀបចំបន្តការជួល។',
        dueMessage: 'សួស្តី {name} នេះជាសាររំលឹកពី CLC Auto Car Rental៖ រថយន្ត {car} ({plate}) ដែលអ្នកបានជួល ត្រូវប្រគល់នៅថ្ងៃទី {date} មុនម៉ោង ១៨:០០ និងមានកម្រិតសាំងដូចពេលទទួល។ សូមឆ្លើយតប ប្រសិនបើអ្នកត្រូវការបន្តការជួល។',
      },
      status: {
        overdue: 'ហួសកំណត់ {days} ថ្ងៃ',
        dueToday: 'ដល់ថ្ងៃប្រគល់',
        dueIn: 'ដល់កំណត់ក្នុង {days} ថ្ងៃ',
        active: 'កំពុងជួល (នៅសល់ {days} ថ្ងៃ)',
        returned: 'បានប្រគល់',
      },
      errors: {
        selectVehicle: 'សូមជ្រើសរើសរថយន្តដែលត្រូវកំណត់។',
        customerDetails: 'សូមបញ្ចូលឈ្មោះអតិថិជន និងលេខទូរស័ព្ទ។',
        invalidReturnDate: 'ថ្ងៃប្រគល់មិនអាចមុនថ្ងៃចាប់ផ្តើមជួលបានទេ។',
      },
    },
    detail: {
      backToCatalog: 'ត្រឡប់ទៅបញ្ជីរថយន្ត',
      vehiclePhotos: 'រូបថតរថយន្ត',
      vehicleColors: 'ពណ៌រថយន្ត',
      colors: { black: 'ខ្មៅ', white: 'ស' },
      dailyRate: 'តម្លៃប្រចាំថ្ងៃ',
      monthlyRate: 'តម្លៃប្រចាំខែ (៣០ ថ្ងៃ)',
      notOffered: 'មានតែតម្លៃប្រចាំថ្ងៃ',
      upfrontNote: 'ត្រូវបង់ប្រាក់ថ្លៃជួលសរុបមុនពេលទទួលរថយន្តតាមកិច្ចសន្យា។',
      estimatorTitle: 'គណនាតម្លៃជួលសរុប',
      rentalModeDay: 'ជួលប្រចាំថ្ងៃ',
      rentalModeMonth: 'ជួលប្រចាំខែ',
      durationDays: 'ចំនួនថ្ងៃជួល',
      durationMonths: 'ចំនួនខែជួល',
      estimatedTotal: 'ទឹកប្រាក់សរុបត្រូវបង់ពេលទទួលរថយន្ត',
      bookViaTelegram: 'កក់តាម Telegram',
      requestModalOpen: 'ផ្ញើសំណើសុំជួល',
      specsHeading: 'លក្ខណៈបច្ចេកទេសរថយន្ត',
      groupPowertrain: 'ម៉ាស៊ីន និងការស៊ីប្រេង',
      groupCabin: 'កៅអី និងផ្នែកខាងក្នុង',
      groupIncluded: 'សុវត្ថិភាព និងឧបករណ៍ភ្ជាប់មកជាមួយ',
      conditionsHeading: 'លក្ខខណ្ឌជួល និងការសងរថយន្ត',
      paymentRule: 'បង់ប្រាក់ថ្លៃជួល ១០០% នៅពេលទទួលរថយន្ត។',
      contractRule: 'ស្ថានភាពរថយន្ត ប្រាក់កក់ និងការទទួលខុសត្រូវត្រូវបានកត់ត្រាក្នុងកិច្ចសន្យា CLC។',
      returnRule: 'សងរថយន្តនៅការិយាល័យ CLC ភ្នំពេញ ឲ្យទាន់ថ្ងៃម៉ោងកំណត់ និងកម្រិតសាំងដូចដើម។',
      requestDrawerTitle: 'បំពេញសំណើសុំជួលរថយន្ត',
      requestDrawerSub: 'បំពេញកាលបរិច្ឆេទខាងក្រោម ដើម្បីរៀបចំព័ត៌មានផ្ញើជូនបុគ្គលិក CLC។',
      fieldName: 'ឈ្មោះពេញ',
      fieldPhone: 'លេខទូរស័ព្ទ ឬ Telegram (@username)',
      fieldStartDate: 'ថ្ងៃទទួលរថយន្ត',
      fieldReturnDate: 'ថ្ងៃសងរថយន្តវិញ',
      fieldNotes: 'កំណត់សម្គាល់បន្ថែម',
      submitRequest: 'រៀបចំព័ត៌មានកក់',
      requestSentTitle: 'ព័ត៌មានកក់រួចរាល់',
      requestSentBody: 'សំណើរបស់អ្នកត្រូវបានរៀបចំរួចរាល់។ សូមចុចបើក Telegram ដើម្បីផ្ញើជូនបុគ្គលិកផ្នែកជួលផ្ទាល់។',
      openTelegramNow: 'កក់តាម Telegram',
      closeModal: 'បិទ',
    },
    termsPage: {
      heading: 'លក្ខខណ្ឌជួល ការបង់ប្រាក់ និងការសងរថយន្ត',
      subheading: 'គោលការណ៍ផ្លូវការរបស់ CLC Auto Car Rental ដើម្បីឲ្យអតិថិជនជ្រាបច្បាស់មុនពេលមកទទួលរថយន្ត។',
      paymentHeading: 'លក្ខខណ្ឌតម្លៃ និងការបង់ប្រាក់',
      paymentItems: [
        'បង់ប្រាក់សរុបមុន៖ អតិថិជនត្រូវបង់ថ្លៃជួលសរុបទាំងអស់នៅពេលប្រគល់រថយន្ត។',
        'តម្លៃថ្ងៃ និងខែ៖ កញ្ចប់ប្រចាំខែសម្រាប់រយៈពេល ៣០ ថ្ងៃជាប់គ្នា (ឧទាហរណ៍ Toyota Prius $350/ខែ ធៀបនឹង $35/ថ្ងៃ)។',
        'មធ្យោបាយបង់ប្រាក់៖ សាច់ប្រាក់ដុល្លារ (USD) ឬផ្ទេរតាម ABA / KHQR នៅការិយាល័យ។',
        'ប្រេងឥន្ធនៈ៖ កម្រិតសាំងត្រូវបានកត់ត្រាពេលប្រគល់ និងត្រូវចាក់បំពេញឲ្យស្មើកម្រិតដើមវិញពេលសងរថយន្ត។',
      ],
      documentsHeading: 'ឯកសារតម្រូវ និងប្រាក់កក់',
      documentsItems: [
        'ប័ណ្ណបើកបរដែលមានសុពលភាពស្របច្បាប់ក្នុងប្រទេសកម្ពុជា។',
        'លិខិតឆ្លងដែនច្បាប់ដើម ឬអត្តសញ្ញាណប័ណ្ណសញ្ជាតិខ្មែរ។',
        'ប្រាក់កក់ធានា ឬឯកសារតម្កល់តាមការព្រមព្រៀងក្នុងកិច្ចសន្យាជួល។',
      ],
      contractHeading: 'កិច្ចសន្យា និងការថែទាំរថយន្ត',
      contractItems: [
        'ការត្រួតពិនិត្យរួមគ្នា៖ ស្នាមឆ្កូត សំបកកង់ និងគីឡូម៉ែត្រត្រូវកត់ត្រាលើកិច្ចសន្យាមុនពេលចេញដំណើរ។',
        'ប្រព័ន្ធ GPS៖ រថយន្តគ្រប់គ្រឿងប្រើប្រាស់ប្រព័ន្ធ TrackSolid Pro GPS។ ហាមដោះ ឬរំខានឧបករណ៍ GPS ជាដាច់ខាត។',
        'ការខូចខាត៖ អ្នកជួលត្រូវទទួលខុសត្រូវលើការខូចខាតក្នុងអំឡុងពេលជួល ទៅតាមមាត្រាក្នុងកិច្ចសន្យាដែលបានចុះហត្ថលេខា។',
      ],
      returnHeading: 'ការណែនាំអំពីការសងរថយន្ត',
      returnItems: [
        'សូមយករថយន្តមកសងនៅទីតាំង CLC Auto ឲ្យទាន់កាលបរិច្ឆេទ និងម៉ោងដែលមានក្នុងកិច្ចសន្យា។',
        'បុគ្គលិកនឹងពិនិត្យផ្នែកខាងក្រៅ ខាងក្នុង និងកម្រិតសាំងភ្លាមៗពេលទទួលរថយន្តមកវិញ។',
        'ត្រូវការបន្ថែមថ្ងៃជួល? សូមទាក់ទងបុគ្គលិកតាម Telegram មុន ២៤ ម៉ោង ដើម្បីកែសម្រួលកាលវិភាគសង។',
      ],
      ctaHeading: 'ត្រៀមខ្លួនពិនិត្យរថយន្តទំនេរហើយឬនៅ?',
      ctaSub: 'មើលតារាងរថយន្តរបស់យើង ឬផ្ញើសារមកកាន់បុគ្គលិកតាម Telegram ឥឡូវនេះ។',
    },
    footer: {
      summary: 'សេវាជួលរថយន្តប្រចាំថ្ងៃ និងប្រចាំខែនៅភ្នំពេញ តម្លៃច្បាស់លាស់ កិច្ចសន្យាត្រឹមត្រូវ និងទំនាក់ទំនងរហ័សតាម Telegram។',
      address: 'ផ្លូវ 2004 (ម៉ៃដា) ខណ្ឌសែនសុខ រាជធានីភ្នំពេញ',
      hours: 'បើករៀងរាល់ថ្ងៃ ចន្ទ - អាទិត្យ ម៉ោង 07:30 - 18:30',
      linksHeading: 'តំណភ្ជាប់រហ័ស',
      contactHeading: 'ផ្នែកទំនាក់ទំនងជួល',
      telegramHandle: 'Telegram: @CLCAutoRental',
      phoneLabel: 'ទូរស័ព្ទ: +855 12 847 390',
      rights: 'CLC Auto Car Rental. តម្លៃទាំងអស់គិតជាប្រាក់ដុល្លារ (USD)។',
    },
  },
  zh: {
    brandName: 'CLC Auto',
    brandTag: '金边汽车租赁服务',
    nav: {
      cars: '全部车型',
      terms: '租车条款',
      faq: '常见问题',
      staff: '员工后台',
      telegramCta: 'Telegram 预订',
    },
    hero: {
      eyebrow: 'CLC AUTO 汽车租赁',
      headline: '柬埔寨透明日租与月租车价。',
      subtext: '在线查看真实车价、全额预付规则与车辆档期，快速通过 Telegram 联系预订。',
      primaryCta: '浏览车型',
      secondaryCta: '租车条款',
    },
    catalog: {
      heading: '在租车队与公开报价',
      subheading: '按车型筛选对比日租与月租价格。提车签约时需一次性支付全部租金。',
      searchLabel: '搜索车辆',
      searchPlaceholder: '按车型、类别或车牌搜索...',
      filters: {
        all: '全部车型',
        sedan: '轿车 Sedan',
        hatchback: '掀背车',
        suv: '越野 SUV',
        mpv: '商务车 MPV',
        pickup: '四驱皮卡',
      },
      perDay: '/ 天',
      perMonth: '/ 月',
      dailyOnly: '仅提供日租',
      availableNow: '现车可租',
      nextAvailable: '预计归还',
      seats: '座',
      viewDetails: '查看价格与配置',
      emptyTitle: '当前分类暂无车辆。',
      emptyReset: '显示全部车型',
    },
    howToRent: {
      heading: '三步快速完成租车',
      subheading: '手续清晰透明，金边门店快速验车交接钥匙。',
      steps: [
        {
          title: '挑选合适车型',
          body: '按轿车、SUV、皮卡或商务车筛选，确认公开的日租或月租费用及车辆档期。',
        },
        {
          title: 'Telegram 确认档期',
          body: '将预计提车日期、还车日期以及有效驾照与护照照片发送给 CLC 客服。',
        },
        {
          title: '签署合同并付款',
          body: '现场核对纸质租车合同与车况清单，一次性付清租期全款即可提车出发。',
        },
      ],
    },
    conditionsBento: {
      heading: '清晰透明的租车须知',
      subheading: '签约提车前您需要了解的核心规则。',
      paymentTitle: '提车时一次性付清租金',
      paymentBody: '客户在领取车钥匙及签约时需支付 100% 约定日租或月租费用，无任何隐藏手续费。',
      paymentHighlight: '参考价格：丰田普锐斯 (Prius) $35/天 或 $350/月',
      contractTitle: '正式纸质租车合同',
      contractBody: '每次交车均附带外观检查记录、油表刻度确认及双方签署的 CLC 租车协议。',
      gpsTitle: 'TrackSolid Pro GPS 安全定位',
      gpsBody: '全系车辆均配备实时 GPS 防盗与安全定位终端，保障柬埔寨全境行车安全与救援支持。',
      returnTitle: 'Telegram 跟进与便捷还车',
      returnBody: '按约定日期及同等油量归还车辆即可。如需续租，随时通过 Telegram 联系客服办理。',
      readFullTerms: '阅读完整租车条款',
    },
    faq: {
      heading: '常见租车问题解答',
      subheading: '集中解答客户最常咨询的价格、付款与用车规范。',
      items: [
        {
          q: '租金在什么时候支付？',
          a: '客户在提车并签署租车合同时需一次性全额付清租金。支持美元现金以及 ABA / KHQR 扫码转账。',
        },
        {
          q: '丰田普锐斯 (Toyota Prius) 日租和月租多少钱？',
          a: '丰田普锐斯日租为 $35/天，包月（30天）优惠价为 $350/月，非常适合在金边长期通勤使用。',
        },
        {
          q: '租车需要准备哪些证件？',
          a: '需出示可在柬埔寨合法使用的有效驾驶证、护照原件（或柬埔寨身份证），并按合同约定交纳押金。',
        },
        {
          q: '租用的车辆可以开出金边去外省吗？',
          a: '可以。所有车辆均支持柬埔寨各省份铺装道路行驶，并配有 GPS 定位系统以便提供道路协助。',
        },
        {
          q: '如果临时需要延长租期怎么办？',
          a: '请至少在约定还车日期前 24 小时通过 Telegram 联系 CLC 员工，确认车辆后续档期并补足续租费用。',
        },
      ],
    },
    staff: {
      title: '员工租车管理面板',
      subtitle: '跟踪已分配车辆、归还日期、付款状态及已归还车辆。信息会同步至客户车型目录。',
      resetDemo: '重置演示数据',
      recordRental: '登记新租赁',
      kpis: {
        overdueReturns: '逾期还车',
        dueWithin48h: '48 小时内到期',
        outOnRent: '当前租出总数',
        availableInYard: '门店可用车辆',
      },
      tabs: {
        awaitingReturn: '待归还',
        overdue: '已逾期',
        dueSoon: '即将到期',
        active: '租用中',
        returnedHistory: '归还记录',
      },
      searchLabel: '搜索租赁记录',
      searchPlaceholder: '搜索车型、车牌或客户...',
      table: {
        vehiclePlate: '车辆与车牌',
        customer: '客户',
        rentalDates: '租赁日期',
        payment: '付款',
        returnStatus: '归还状态',
        actions: '操作',
        start: '开始：',
        due: '到期：',
        returned: '已归还：',
        paid: '已全额付款',
        pending: '待确认',
        reminder: '提醒',
        markReturned: '标记为已归还',
        completed: '已完成',
      },
      emptyTitle: '此视图中没有租赁记录。',
      emptyBody: '所有车辆可能已归还至金边门店，或清除搜索条件后重试。',
      modal: {
        title: '登记车辆租赁',
        subtitle: '分配车辆、记录约定归还日期并确认预付款状态。',
        close: '关闭窗口',
        assignedVehicle: '已分配车辆',
        currentlyOut: '租用中',
        inYard: '门店可用',
        perDay: '每天',
        perMonth: '每月',
        customerName: '客户姓名',
        phoneNumber: '电话号码',
        telegramHandle: 'Telegram 账号',
        rentalStart: '租赁开始日期',
        returnDate: '约定归还日期',
        rentalAmount: '租赁总金额（美元）',
        paymentStatus: '预付款状态',
        paidInFull: '已全额付款（100%）',
        pendingVerification: '待核实',
        notes: '合同 / 押金备注',
        cancel: '取消',
        save: '保存租赁记录',
      },
      reminder: {
        title: 'Telegram 还车提醒',
        recipient: '收件人',
        copied: '已复制',
        copy: '复制消息',
        openTelegram: '在 Telegram 中打开',
        overdueMessage: '您好 {name}，这里是 CLC Auto Car Rental。您租用的 {car}（{plate}）原定于 {date} 归还。请告知预计还车时间，或联系我们办理续租。',
        dueMessage: '您好 {name}，CLC Auto Car Rental 提醒您：您租用的 {car}（{plate}）应于 {date} 18:00 前归还，油量需与取车时一致。如需续租，请回复此消息。',
      },
      status: {
        overdue: '逾期 {days} 天',
        dueToday: '今日到期',
        dueIn: '{days} 天后到期',
        active: '租用中（剩余 {days} 天）',
        returned: '已归还',
      },
      errors: {
        selectVehicle: '请选择要分配的车辆。',
        customerDetails: '请输入客户姓名和电话号码。',
        invalidReturnDate: '约定归还日期不能早于租赁开始日期。',
      },
    },
    detail: {
      backToCatalog: '返回车型列表',
      vehiclePhotos: '车辆照片',
      vehicleColors: '车身颜色',
      colors: { black: '黑色', white: '白色' },
      dailyRate: '日租价格',
      monthlyRate: '月租价格 (30天)',
      notOffered: '仅支持按日租用',
      upfrontNote: '签约提车时需一次性付清全部租金。',
      estimatorTitle: '租金费用试算',
      rentalModeDay: '按日租用',
      rentalModeMonth: '按月包车',
      durationDays: '租用天数',
      durationMonths: '租用月数',
      estimatedTotal: '提车应付总额',
      bookViaTelegram: 'Telegram 预订',
      requestModalOpen: '提交租车意向单',
      specsHeading: '车辆详细参数',
      groupPowertrain: '动力与油耗',
      groupCabin: '座舱与空间',
      groupIncluded: '安全与随车配置',
      conditionsHeading: '租用与归还规则',
      paymentRule: '提车交接时需支付 100% 约定租金总额。',
      contractRule: '车况记录、押金标准及损坏责任条款均以签署的 CLC 纸质合同为准。',
      returnRule: '请于约定还车日期及时间前将车辆归还至 CLC 金边门店，并保持相同油量。',
      requestDrawerTitle: '填写租车预约单',
      requestDrawerSub: '填写您的用车日期，自动生成预订摘要以便通过 Telegram 发送给客服。',
      fieldName: '您的姓名',
      fieldPhone: '电话或 Telegram (@用户名)',
      fieldStartDate: '提车日期',
      fieldReturnDate: '还车日期',
      fieldNotes: '备注信息（选填）',
      submitRequest: '生成预订摘要',
      requestSentTitle: '预订摘要已生成',
      requestSentBody: '您的用车需求已准备就绪，请点击打开 Telegram 直接发送给我们的租车前台。',
      openTelegramNow: 'Telegram 预订',
      closeModal: '关闭',
    },
    termsPage: {
      heading: '租车条款、付款说明与还车指南',
      subheading: 'CLC Auto 公开透明的租车政策，让您在到店提车前清楚了解每一项要求。',
      paymentHeading: '价格与付款要求',
      paymentItems: [
        '全额预付：客户在提车签字交接时需一次性支付全部约定租金。',
        '日租与月租：包月价格按连续 30 天计算（例如丰田普锐斯月租 $350，日租 $35）。',
        '支付方式：门店支持美元现金及 ABA / KHQR 实时转账。',
        '燃油规则：交车时在合同记录油表位置，还车时请保持同等油量。',
      ],
      documentsHeading: '所需证件与押金',
      documentsItems: [
        '在柬埔寨合法有效的驾驶证原件。',
        '有效护照原件（含有效签证）或柬埔寨国民身份证。',
        '按签署的租车合同约定提交押金或担保证件。',
      ],
      contractHeading: '租车合同与车辆爱护',
      contractItems: [
        '共同验车：出发前由员工与客户共同确认车身划痕、轮胎状况及里程数并写入合同。',
        'GPS 安全监控：车辆统一安装 TrackSolid Pro GPS 终端，严禁私自拆卸或屏蔽定位设备。',
        '损坏与维修责任：租期内发生的碰撞或无法修复的损坏，严格按照双方签署的租车合同条款执行赔偿。',
      ],
      returnHeading: '还车说明与续租指引',
      returnItems: [
        '请按合同注明的归还日期与时间将车辆开回 CLC Auto 金边门店。',
        '员工将在现场核验外观、车内整洁度及油表刻度，确认无误后办理结清。',
        '如需延期还车，请至少提前 24 小时在 Telegram 告知客服以便登记新归还日期。',
      ],
      ctaHeading: '准备查询现车档期？',
      ctaSub: '立即浏览全部在租车辆，或通过 Telegram 直接联系金边门店。',
    },
    footer: {
      summary: '金边便捷透明的日租与月租汽车服务，正规合同保障，Telegram 客服快速响应。',
      address: '柬埔寨金边市森速区 2004 号路 (Maiyda)',
      hours: '营业时间：周一至周日 07:30 - 18:30',
      linksHeading: '快速导航',
      contactHeading: '租车前台',
      telegramHandle: 'Telegram: @CLCAutoRental',
      phoneLabel: '电话: +855 12 847 390',
      rights: 'CLC Auto Car Rental. 所有公开报价均以美元 (USD) 结算。',
    },
  },
}

export const useLocale = () => {
  const locale = useState<LocaleCode>('clc-locale', () => 'en')

  const initLocale = () => {
    if (!import.meta.client) return
    const saved = localStorage.getItem('clc-locale') as LocaleCode | null
    if (saved && (saved === 'en' || saved === 'km' || saved === 'zh')) {
      locale.value = saved
    }
  }

  const setLocale = (code: LocaleCode) => {
    locale.value = code
    if (import.meta.client) {
      localStorage.setItem('clc-locale', code)
      document.documentElement.lang = code
    }
  }

  const t = computed<LocaleStrings>(() => translations[locale.value])

  return {
    locale,
    t,
    initLocale,
    setLocale,
  }
}
