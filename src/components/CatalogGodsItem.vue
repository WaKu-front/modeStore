<template>
  <router-link :to="`/bedroom/${itemBed?.id}`">
    <div class="catalog__goods-item" :class="topItem ? 'topItem' : ''">
      <img
        :src="item?.src || topItem?.src || itemBed?.src"
        :alt="item?.alt || topItem?.alt || itemBed?.alt"
      />
      <div>
        <h3>{{ item?.text || topItem?.text || itemBed?.text }}</h3>
        <img src="@/assets/img/png/4_star.png" alt="" />
        <p>{{ (item?.cost || topItem?.cost || itemBed?.cost) + "$" }}</p>
      </div>
    </div></router-link
  >
</template> 

<script>
export default {
  props: ["item", "topItem", "itemBed"],
};
</script>

<style>
.catalog__goods-item h3 {
  margin-top: 32px;
  font-weight: 700;
  font-size: 18px;
  line-height: 100%;
}
.catalog__goods-item img {
  margin-top: 13px;
}
.catalog__goods-item img:first-child {
  width: 100%;
  height: auto;
  max-height: 365px;
object-fit: cover;
}
.catalog__goods-item p {
  margin-top: 19px;
  font-weight: 700;
  font-size: 24px;
  line-height: 100%;
}
.topItem {
  display: flex;
  gap: 32px;
  align-items: center;
  justify-content: center;
  padding: 0 86px 0 0;
}
</style>