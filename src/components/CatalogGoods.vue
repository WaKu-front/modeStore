<template>
  <div class="catalog__goods-items">
    <ul
      class="catalog__goods-list"
      v-for="CatalogGood in CatalogGoods"
      :key="CatalogGood.src"
    >
      <li>
        <div class="catalog__goods-type">
          <img :src="CatalogGood.src" :alt="CatalogGood.alt" />

          <div>
            <h2>{{ CatalogGood.type }}</h2>
            <p>{{ CatalogGood.text }}</p>
            <ViewButton :classView="'VA white'" />
          </div>
        </div>
      </li>

      <li>
        <CatalogGodsItem
      :item="item"
          v-for="item in CatalogGood.items"
          :key="item.src"
        />
      </li>
    </ul>
  </div>
</template>

<script>
import CatalogGodsItem from "@/components/CatalogGodsItem.vue";
import ViewButton from "@/components/viewBtn.vue";
export default {
  props: ["CatalogGoods"],
  components: { ViewButton, CatalogGodsItem },
};
</script>

<style>
.catalog__goods-list {
  margin-top: 57px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}
.catalog__goods-list li:first-child {
  background: #00000066;
  display: flex;
  justify-content: center;
}
.catalog__goods-list li:last-child {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-column: span 3;
  gap: 24px;
}

.catalog__goods-list:nth-child(even) {
  direction: rtl;
}

.catalog__goods-list:nth-child(even) > li {
  direction: ltr;
}

.catalog__goods-list:nth-child(even) li:last-child {
  direction: rtl;
}

.catalog__goods-list:nth-child(even) li:last-child * {
  direction: ltr;
}

.catalog__goods-type {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}
.catalog__goods-type img {
  z-index: -1;
  position: absolute;
  height: 100%;
  width: 100%;
}

.catalog__goods-type div {
  padding: 160px 47px;
  color: #ffffff;
}
.catalog__goods-type div > *:not(:last-child) {
  margin-bottom: 30px;
}
</style> 