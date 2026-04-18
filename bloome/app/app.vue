<script setup lang="ts">
// Global Organization JSON-LD — present on every page
useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Bakery',
        name: 'Bloomé Studio',
        description: 'Handmade translucent flower jelly cakes, made to order in Brooklyn.',
        url: 'https://bloome.studio',
        logo: 'https://bloome.studio/favicon.ico',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '184 Kent Ave',
          addressLocality: 'Brooklyn',
          addressRegion: 'NY',
          postalCode: '11211',
          addressCountry: 'US',
        },
        openingHoursSpecification: [
          { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday', 'Sunday'], opens: '10:00', closes: '14:00' },
        ],
        sameAs: ['https://www.instagram.com/bloome_studio'],
      }),
    },
  ],
})
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
