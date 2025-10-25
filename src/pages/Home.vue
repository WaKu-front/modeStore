<template>
  <main class="main">
    <Features />
    <Catalog />
    <Discount />
    <TopRating />
  </main>
</template>

<script>
import Header from "@/components/Header.vue";
import Features from "@/components/Features.vue";
import Catalog from "@/components/Catalog.vue";
import Discount from "@/components/Discount.vue";
import TopRating from "@/components/TopRating.vue";

export default {
  components: {
    Header,
    Features,
    Catalog,
    Discount,
    TopRating,
  },
};
</script>

<style>
</style> 