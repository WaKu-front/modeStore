<template>
  <section class="catalog">
    <div class="container">
      <!-- Баннеры (две большие карточки) -->
      <div class="catalog__doubledItem">
        <DoubledItem
          v-for="catalogItem in catalogItems"
          :key="catalogItem.src"
          :catalogItem="catalogItem"
        />
      </div>

      <!-- Основной блок с категориями и товарами -->
      <div class="catalog__goods">
        <CatalogGoods :CatalogGoods="catalogGoodsData" />
      </div>
    </div>
  </section>
</template>

<script>
import DoubledItem from "@/components/DoubledItem.vue";
import CatalogGoods from "@/components/CatalogGoods.vue";

export default {
  components: { DoubledItem, CatalogGoods },

  data() {
    return {
      // Баннеры
      catalogItems: [
        {
          src: require("@/assets/img/png/Chair.png"),
          alt: "Chair",
          title: "INY VINTAGE CHAIR",
        },
        {
          src: require("@/assets/img/png/Vase.png"),
          alt: "Vase",
          title: "LARGE TERRACOTA VASE",
        },
      ],

      // Категории товаров
      catalogGoodsData: [
        {
          type: "DECOR",
          text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          src: require("@/assets/img/png/Bottle.png"),
          alt: "Bottle",
          items: [
            {
              src: require("@/assets/img/png/Towel.png"),
              alt: "Towel",
              text: "LINEN BEACH TOWEL",
              rating: 4,
              cost: 30,
            },
            {
              src: require("@/assets/img/png/Glass__Box.png"),
              alt: "Glass Box",
              text: "Square Clear Glass Box",
              rating: 4,
              cost: 30,
            },
            {
              src: require("@/assets/img/png/Ceramic__Plates.png"),
              alt: "Plates",
              text: "4-pack Small Ceramic Plates",
              rating: 4,
              cost: 30,
            },
          ],
        },
        {
          type: "BOHO CHIC",
          text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          src: require("@/assets/img/png/Bottle.png"),
          alt: "Basket",
          items: [
            {
              src: require("@/assets/img/png/Wire__Basket.png"),
              alt: "Wire Basket",
              text: "Metal Wire Basket",
              rating: 4,
              cost: 30,
            },
            {
              src: require("@/assets/img/png/Jute__Placemat.png"),
              alt: "Placemat",
              text: "Round Jute Placemat",
              rating: 4,
              cost: 30,
            },
            {
              src: require("@/assets/img/png/Ceramic__Plates.png"),
              alt: "Plates",
              text: "4-pack Small Ceramic Plates",
              rating: 4,
              cost: 30,
            },
          ],
        },
      ],
    };
  },
};
</script>

<style scoped>
.catalog__doubledItem {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 23px;
  margin-bottom: 50px;
}

/* адаптив для телефонов */
@media (max-width: 768px) {
  .catalog__doubledItem {
    grid-template-columns: 1fr;
  }
}
</style>
