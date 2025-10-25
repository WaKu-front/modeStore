<template>
  <section class="discount">
    <div class="discount__back">
      <img :src="discount.src" alt="discount background" />
      <div class="discount__card">
        <h3>{{ discount.title }}</h3>
        <h4>
          {{ discount.cost }}
          <span>{{ discount.crossedOut }}</span>
        </h4>
        <p>{{ discount.text }}</p>
        <ViewButton :classView="'VD'" />
      </div>
    </div>
  </section>
</template>

<script>
import ViewButton from "@/components/viewBtn.vue";
export default {
  components: { ViewButton },
  data() {
    return {
      discount: {
        src: require("@/assets/img/jpg/Dicscount.jpg"),
        title: "BEDSHEET SETS",
        cost: "$50.00",
        crossedOut: "$220.00",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
      },
    };
  },
};
</script>

<style>
.discount {
  margin-top: 104px;
  width: 100%;
}

.discount__back {
  position: relative;
  width: 100%;
  height: 510px;
  overflow: hidden;
}

.discount__back img {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
  top: 0;
  left: 0;
}

.discount__card {
  position: absolute;
  top: 55%;
  left: 10%; /* немного отступ слева */
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.9);
  padding: 61px 103px 60px 130px;
  border-radius: 8px;
  max-width: 545px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.discount__card h3 {
  font-size: 27px;
  font-weight: 700;
  color: #323334;
  margin-bottom: 16px;
}

.discount__card h4 {
  font-family: Roboto;
  font-weight: 700;
  font-size: 28px;
  line-height: 100%;
  color: #7b5136;
  margin-bottom: 16px;
}

.discount__card h4 span {
  font-family: Roboto;
  font-weight: 700;
  font-size: 16px;
  color: #7b5136;
  line-height: 100%;
  text-decoration: line-through;
  margin: 7px 0;
}

.discount__card p {
  font-size: 14px;
  line-height: 150%;
  color: #555;
  margin-bottom: 16px;
}

.discount__card button {
  font-weight: 700;
  border: 1px solid #000;
  padding: 14px 24px;
  background: transparent;
  transition: 0.3s;
}

.discount__card button:hover {
  background: #000;
  color: #fff;
}
</style>
