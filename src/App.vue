<template>
  <Header :pages="pages" :logos="logos" />
  <router-view />
</template>

<script>
import Header from "@/components/Header.vue";
export default {
  components: {
    Header,
  },
  data() {
    return {
      pages: [
        { title: "HOME", url: "/" },
        { title: "STORE", url: "/bedroom" },
        { title: "ACCESSORIES", url: "/bedroom" },
        { title: "BRAND", url: "/bedroom" },
        { title: "PAGES", url: "/404" },
        { title: "ABOUT US", url: "/404" },
        { title: "NEWS", url: "/404" },
        { title: "CONTACT US ", url: "/404" }, //страницы которые отправляются в pages
      ],
      logos: [
        { alt: "Search", src: require("@/assets/img/svg/Search.svg") },
        { alt: "Profile", src: require("@/assets/img/svg/Profile.svg") },
        { alt: "Bag", src: require("@/assets/img/svg/Bag.svg") },
        { alt: "Like", src: require("@/assets/img/svg/Like.svg") }, //логотипы которые отправляются в pages
      ],
    };
  },
};
</script>

<style>
</style>