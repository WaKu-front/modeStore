<template>
  <div class="slider-container">
    <button class="arrow left" @click="prevSlide">&#10094;</button>

    <div class="slider-track">
      <div
        class="slide"
        v-for="item in items"
        :key="item.id"
      >
        <router-link :to="`/bedroom/${item.id}`">
          <CatalogGodsItem :itemBed="item" />
        </router-link>
      </div>
    </div>

    <button class="arrow right" @click="nextSlide">&#10095;</button>
  </div>
</template>

<script>
import CatalogGodsItem from "@/components/CatalogGodsItem.vue";
import BeroomItems from "@/bedroomsDB";

export default {
  components: { CatalogGodsItem },
  data() {
    return {
      items: BeroomItems, // база данных та же
      currentIndex: 0,
      visibleCards: 3, // количество карточек на экране
    };
  },
  computed: {
    trackStyle() {
      const shift = (100 / this.visibleCards) * this.currentIndex;
      return {
        transform: `translateX(-${shift}%)`,
        width: `${(100 / this.visibleCards) * this.items.length}%`,
      };
    },
  },
  methods: {
    nextSlide() {
      if (this.currentIndex < this.items.length - this.visibleCards) {
        this.currentIndex++;
      } else {
        this.currentIndex = 0;
      }
    },
    prevSlide() {
      if (this.currentIndex > 0) {
        this.currentIndex--;
      } else {
        this.currentIndex = this.items.length - this.visibleCards;
      }
    },
  },
};
</script>

<style scoped>
.slider-container {
  position: relative;
  overflow: hidden;
  width: 100%;
  margin-top: 30px;
}

.slider-track {
  display: flex;
  transition: transform 0.5s ease;
}

.slide {
  flex: 0 0 calc(100% / 3); /* показываем 3 карточки */
  padding: 10px;
  box-sizing: border-box;
}

.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: #222;
  color: #fff;
  border: none;
  padding: 12px;
  cursor: pointer;
  border-radius: 50%;
  font-size: 20px;
  z-index: 10;
}

.arrow.left {
  left: 10px;
}

.arrow.right {
  right: 10px;
}

.arrow:hover {
  background: #444;
}

.router-link {
  text-decoration: none;
}
</style>
