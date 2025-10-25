<template>
  <div class="catalog__doubledItem-item">
    <img :src="catalogItem.src" :alt="catalogItem.title" />
    <div>
      <h2>{{ catalogItem.title }}</h2>
      <ViewButton :classView="'VD'" />
    </div>
  </div>
</template>

<script>
import ViewButton from "@/components/viewBtn.vue";
export default {
  components: { ViewButton },
  props: ["catalogItem"],
};
</script>

<style>
.catalog__doubledItem-item {
  display: flex;
  align-items: center;
  background: #fafafa;
  margin-top: 23px;
}
.catalog__doubledItem-item:nth-of-type(2) {
  background: #eae9e7;
}
.catalog__doubledItem-item h2 {
  margin-bottom: 40px;
}
</style>