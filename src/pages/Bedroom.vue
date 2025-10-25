<template>
  <h3 class="Bedroom__title">HOMEPAGE/ BRAND/ H&M HOME/ BEDROOM</h3>
  <div class="memberExclusive">
    <h2 class="memberExclusive__title">MEMBER EXCLUSIVE</h2>
    <p class="memberExclusive__text">
      15% OFF EVERYTHING + EXTRA $10 OFF FOR PLUS STATUS
    </p>
    <a href="" class="memberExclusive__link"
      ><span>NOT A MEMBER?</span> JOIN NOW TO SHOP.</a
    >
  </div>

  <div class="container Bedroom">
    <!-- Слева: Фильтры -->
    <aside class="Bedroom__filters">
      <!-- NEW ARRIVALS -->
      <div class="filter-block">
        <h4>NEW ARRIVALS</h4>
        <ul>
          <li
            @click="setActiveCategory('new')"
            :class="{ active: activeCategory === 'new' }"
          >
            New arrivals
          </li>
        </ul>
      </div>

      <!-- SHOP BY ROOM -->
      <div class="filter-block">
        <h4>SHOP BY ROOM</h4>
        <ul>
          <li
            v-for="room in shopByRoom"
            :key="room"
            @click="setActiveRoom(room)"
            :class="{ active: activeRoom === room }"
          >
            {{ room }}
          </li>
        </ul>
      </div>

      <!-- SHOP BY CONCEPT -->
      <div class="filter-block">
        <h4>SHOP BY CONCEPT</h4>
        <ul>
          <li
            v-for="concept in shopByConcept"
            :key="concept"
            @click="setActiveConcept(concept)"
            :class="{ active: activeConcept === concept }"
          >
            {{ concept }}
          </li>
        </ul>
      </div>

      <!-- GENDER -->
      <div class="filter-block">
        <h4>GENDER</h4>
        <ul>
          <li
            @click="setActiveGender('Man')"
            :class="{ active: activeGender === 'Man' }"
          >
            Man
          </li>
          <li
            @click="setActiveGender('Woman')"
            :class="{ active: activeGender === 'Woman' }"
          >
            Woman
          </li>
        </ul>
      </div>

      <!-- COLOR -->
      <div class="filter-block">
        <h4>COLOR</h4>
        <div class="color-grid">
          <span
            v-for="color in colors"
            :key="color"
            :style="{ backgroundColor: color }"
            @click="setActiveColor(color)"
            :class="{ active: activeColor === color }"
          ></span>
        </div>
      </div>

      <!-- PRICE -->
      <div class="filter-block">
        <h4>PRICE</h4>
        <ul>
          <li
            v-for="price in prices"
            :key="price"
            @click="setActivePrice(price)"
            :class="{ active: activePrice === price }"
          >
            {{ price }}
          </li>
        </ul>
      </div>
    </aside>

    <!-- Справа: Сетка карточек -->
    <main class="Bedroom__products">
      <ul class="Bedroom__products-grid">
        <CatalogGodsItem
          v-for="itemBed in filteredItems"
          :key="itemBed.src"
          :itemBed="itemBed"
        />
      </ul>
      
    </main>  </div>

</template>

<script>
import CatalogGodsItem from "@/components/CatalogGodsItem.vue";
import BedroomDB from "@/bedroomsDB";
import Slider from "@/components/Slider.vue";
export default {
  components: { CatalogGodsItem, Slider, },

  data() {
    return {
      BeroomItems: BedroomDB,

      filteredItems: [],

      // Фильтры
      shopByRoom: [
        "bedroom",
        "duvet cover sets",
        "sheets",
        "bedspreads & blankets",
        "blankets",
        "curtains",
        "pillowcases",
        "rugs",
        "living room",
        "child room",
        "bathroom",
        "outdoor",
      ],
      shopByConcept: ["Conscious", "Premium Quality", "Classic Collection"],
      colors: [
        "#FFFFFF",
        "#323334",
        "#C4C4C4",
        "#F2C94C",
        "#F2994A",
        "#EB5757",
        "#BB6BD9",
        "#56CCF2",
        "#6FCF97",
        "#219653",
        "#2F80ED",
        "#DF1313",
        "#770505",
        "#0A5D8B",
        "#AD5B12",
        "#4F0E8B",
        "#0A7090",
        "#156008",
      ],
      prices: [
        "0$ – 40$",
        "40$ – 100$",
        "100$ – 150$",
        "150$ – 175$",
        "175$ – 250$",
        "250$ – 350$",
      ],

      // Активные фильтры
      activeCategory: null,
      activeRoom: "bedroom",
      activeConcept: null,
      activeGender: null,
      activeColor: null,
      activePrice: null,
    };
  },

  mounted() {
    this.filteredItems = this.BeroomItems;
  },

  methods: {
    setActiveCategory(category) {
      this.activeCategory = category;
      this.applyFilters();
    },
    setActiveRoom(room) {
      this.activeRoom = room;
      this.applyFilters();
    },
    setActiveConcept(concept) {
      this.activeConcept = concept;
      this.applyFilters();
    },
    setActiveGender(gender) {
      this.activeGender = gender;
      this.applyFilters();
    },
    setActiveColor(color) {
      this.activeColor = color;
      this.applyFilters();
    },
    setActivePrice(priceRange) {
      this.activePrice = priceRange;
      this.applyFilters();
    },

    applyFilters() {
      this.filteredItems = this.BeroomItems.filter((item) => {
        const categoryMatch = this.activeCategory
          ? item.category === this.activeCategory
          : true;
        const roomMatch = this.activeRoom
          ? item.room === this.activeRoom
          : true;
        const conceptMatch = this.activeConcept
          ? item.concept === this.activeConcept
          : true;
        const genderMatch = this.activeGender
          ? item.gender === this.activeGender
          : true;
        const colorMatch = this.activeColor
          ? item.color === this.activeColor
          : true;
        let priceMatch = true;
        if (this.activePrice) {
          const [min, max] = this.activePrice
            .replace("$", "")
            .split("–")
            .map((x) => parseInt(x.trim()));
          priceMatch = item.cost >= min && item.cost <= max;
        }
        return (
          categoryMatch &&
          roomMatch &&
          conceptMatch &&
          genderMatch &&
          colorMatch &&
          priceMatch
        );
      });
    },
  },
};
</script>

<style scoped>
.Bedroom {
  display: flex;
  gap: 40px;
  margin-top: 40px;
}

.Bedroom__filters {
  width: 250px;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.filter-block h4 {
  font-weight: 700;
  font-size: 20px;
  margin-bottom: 14px;
}

.filter-block ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.filter-block li {
  cursor: pointer;
  margin-bottom: 12px;
  font-size: 14px;
  transition: all 0.3s ease;
}

.filter-block li.active {
  color: #f81111;
  transform: scale(1.1);
  font-weight: 700;
}

.color-grid {
  display: grid;
  grid-template-columns: repeat(6, 22px);
  gap: 13px;
}

.color-grid span {
  width: 22px;
  height: 22px;
  border-radius: 5px;
  border: 2px solid #aaaaac99;
}

.color-grid span.active {
  border: 2px solid #f81111;
}

.Bedroom__products {
  flex: 1;
}

.Bedroom__products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  list-style: none;
  padding: 0;
  margin: 0;
}
.Bedroom__title {
  text-align: center;
  text-transform: lowercase;
  margin: 54px 0;
  color: #323334;
  font-weight: 400;
  font-size: 18px;
  line-height: 100%;
}
.memberExclusive {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #dce1da;
  padding: 45px 0;
}
.memberExclusive__title {
  font-weight: 500;
  font-size: 38px;
  line-height: 100%;
}
.memberExclusive__text {
  font-weight: 400;
  font-size: 38px;
  line-height: 100%;
  margin-top: 16px;
}
.memberExclusive__link {
  font-weight: 400;
  font-size: 18px;
  line-height: 100%;
  margin-top: 50px;
  color: #323334;
}
</style>
