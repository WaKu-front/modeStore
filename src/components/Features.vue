<template>
  <section class="features">
    <div class="container">
      <div class="features__highlights">
        <div v-for="highlight in highlights" :key="highlight.svg">
          <img :src="highlight.svg" :alt="highlight.name" />
          <span>{{ highlight.name }}</span>
        </div>
      </div>
    </div>

    <div
      class="features__hotDeals"
      v-for="hotDeal in hotDeals"
      :key="hotDeal.src"
    >
      <img :src="hotDeal.src" :alt="hotDeal.title" />
      <div>
        <p>{{ hotDeal.text }}</p>
        <h1>{{ hotDeal.title }}</h1>
        <ViewButton :classView="'VN'" />
      </div>
    </div>
  </section>
</template>

<script>
import ViewButton from "@/components/viewBtn.vue";
export default {
  components: {
    ViewButton,
  },
  data() {
    return {
      highlights: [
        {
          name: "FREE SHIPPING",
          svg: require("@/assets/img/svg/Free__Shipping.svg"),
        },
        {
          name: "100% MONEY BACK",
          svg: require("@/assets/img/svg/Money__Back.svg"),
        },
        { name: "SUPPORT 24/7", svg: require("@/assets/img/svg/Support.svg") },
      ], // Услуги (бесплатная доставка скидки круглосуточная работа)
      hotDeals: [
        {
          src: require("@/assets/img/png/Armchair.png"),
          text: "HOT DEALS THIS WEEK",
          title: "SALE UP 50% MODERN FURNITURE",
        },
      ],
    };
  },
};
</script>

<style>
/* =========== Начало features==================== */
.features__highlights {
  margin-top: 36px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 17.25rem;
}
.features__highlights div {
  display: flex;
  align-items: end;
  gap: 9px;
}

.features__highlights div:nth-of-type(2) {
  gap: 15px;
}
.features__highlights span {
  color: #00000080;

  font-weight: 700;
  font-size: 12px;
  line-height: 100%;
  letter-spacing: 0%;
}
.features__hotDeals {
  margin-top: 13px;
  width: 100%;
  background: #dbd0cccc;
  display: flex;
  justify-content: center;
  padding: 62px 0px 58px 5vw;
  align-items: center;
  gap: 66px;
}

.features__hotDeals div {
  max-width: 465px;
  width: 100%;
}
.features__hotDeals img {
  background: transparent;
}
.features__hotDeals p {
  margin-bottom: 25px;
}
.features__hotDeals h1 {
  margin-bottom: 40px;
}

/* =========== конец features==================== */
</style> 