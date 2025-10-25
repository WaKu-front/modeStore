<template>
  <section class="single">
    <p class="single__path">
      homepage / brand / h&m home / bedroom / duvet cover sets
    </p>

    <div class="single__wrapper">
      <!-- Изображения товара -->
      <div class="single__images">
        <div>
          <img :src="getCurrent.src" alt="" class="main-img" />
          <img v-if="getCurrent.src2" :src="getCurrent.src2" alt="" />
        </div>
        <img v-if="getCurrent.src3" :src="getCurrent.src3" alt="" />
      </div>

      <!-- Информация о товаре -->
      <div class="single__info">
        <h2 class="single__title">{{ getCurrent.text }}</h2>
        <p class="single__price">{{ getCurrent.cost }} $</p>
        <img :src="getCurrent.src" alt="" />
        <p class="single__color">{{ getCurrent.colorText }}</p>

        <div class="single__select">
          <label for="size">Select Size</label>
          <select id="size">
            <option disabled selected>Choose size</option>
            <option>Twin</option>
            <option>Queen</option>
            <option>King</option>
          </select>
        </div>

        <button class="single__btn">Add to Shopping Bag</button>
      </div>
    </div>
    <div class="single__desc">
      <h4>Conscious</h4>
      <p>
        Twin duvet cover set in soft, woven fabric made from a Tencel™ lyocell
        and cotton blend with a printed pattern. One pillowcase. Thread count
        144.
      </p>
      <p>Composition — Cotton 50%, Lyocell 50%</p>
      <p>Art. No. — 0143448004</p>
    </div>
    <Slider />
  </section>
</template>

<script>
import BedroomDB from "@/bedroomsDB";
import Slider from "@/components/Slider.vue";
export default {
  data() {
    return { BeroomItems: BedroomDB, currentItems: null };
  },
  created() {
    this.currentItems = parseInt(this.$route.params.id);
  },
  computed: {
    getCurrent() {
      return this.BeroomItems.find((item) => item.id === this.currentItems);
    },
  },
  components: { Slider },
};
</script>

<style scoped>
.single {
  margin: 60px auto;
  max-width: 1200px;
  color: #323334;
}

.single__path {
  font-weight: 400;
  font-size: 18px;
  line-height: 100%;
  text-align: center;
  margin-bottom: 43px;
}

.single__wrapper {
  display: flex;
  gap: 40px;
}

/* .single__images {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
} */
.single__images div {
  display: flex;
  gap: 24px;
  margin-bottom: 46px;
}
.single__images img {
  width: 100%;
  border-radius: 8px;
  object-fit: cover;
}

.main-img {
  max-width: 500px;
}

.single__info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.single__title {
  font-size: 28px;
  font-weight: 600;
}

.single__price {
  font-size: 22px;
  font-weight: 500;
  margin-top: 10px;
}

.single__color {
  color: #666;
}
.single__info img {
  width: 3.6rem;
  height: 72px;
}
.single__availability {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 10px 0;
}

.single__availability .icon {
  width: 20px;
  height: 20px;
}

.single__select {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.single__select select {
  border: 1px solid #ccc;
  padding: 8px;
  border-radius: 4px;
}

.single__btn {
  background: #222;
  color: #fff;
  border: none;
  padding: 12px;
  margin-top: 10px;
  cursor: pointer;
  border-radius: 6px;
  transition: 0.3s;
}

.single__btn:hover {
  background: #444;
}

.single__desc {
  background: #f0efed;
  max-width: 856px;
  width: 100%;
  padding: 57px 78px;
  margin-top: 30px;
}

.single__desc h4 {
  margin-bottom: 8px;
  font-weight: 600;
}

.single__desc p {
  color: #555;
  line-height: 1.6;
  margin-bottom: 40px;
}
.single__desc p:last-child {
  margin-bottom: 0;
}
.single__desc p:nth-of-type(2) {
  margin-bottom: 15px;
}
.single__desc h4:nth-of-type(2) {
  margin-bottom: 15px;
}
</style>