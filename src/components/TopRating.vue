<template>
  <div class="container">
    <ul class="top__rating-list">
      <TopRatingItem
        v-for="topItem in topItems"
        :key="topItem.src"
        :topItem="topItem"
      />
    </ul>
  </div>
</template>


<script>
import TopRatingItem from "@/components/CatalogGodsItem.vue";
export default {
  components: { TopRatingItem },
  data() {
    return {
      topItems: [
        {
          src: require("@/assets/img/png/Tray__Foot.png"),
          text: "Tray with Foot",
          rating: 4,
          cost: 30,
        },
        {
          src: require("@/assets/img/png/Seat__Cushion.png"),
          text: "Twill Seat Cushion",
          rating: 4,
          cost: 30,
        },
        {
          src: require("@/assets/img/png/Beverage__Glass.png"),
          text: "Fluted Beverage Glass",
          rating: 4,
          cost: 30,
        },

      ],
    };
  },
};
</script>

<style>
.top__rating-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px; /* расстояние между карточками */
  list-style: none; /* убираем стандартные маркеры ul */
  padding: 0;
  margin: 0;
}
</style>