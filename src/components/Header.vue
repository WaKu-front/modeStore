 <template>
  <div class="header">
    <div class="container">
      <nav class="header__nav">
        <router-link to="/"><h2>MOODY STUDIO</h2></router-link>
        <ul class="header__list">
          <li
            class="header__logo"
            v-for="logo in logos"
            :key="logo.alt"
            @click="onLogoClick(logo)"
          >
            <img :src="logo.src" :alt="logo.alt" />
          </li>
        </ul>
      </nav>
      <ul class="header__list link">
        <li v-for="page in pages" :key="page.url">
          <router-link :to="page.url" class="header__link"
            ><img src="" alt="" />
            <p>{{ page.title }}</p></router-link>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  props: ["pages", "logos"], // Передает Страницы и Логотипы

  methods: {
    onLogoClick(logo){
      logo.alt == 'Bag' ?   this.$router.push("/bag") :''
    }
  },
};

</script>

<style>
.header__nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 34px 0 0 0;
}
.header__list {
  display: flex;
  gap: 37px; /* отступ между пунктами */
  align-items: center;
  justify-content: center;
}
.header__link {
  display: flex;
  align-items: center;
}
.header__list.link {
  margin-top: 19px;
  padding: 38px 0;
  gap: 69px;
  border-top: 1px solid #323334;
  border-bottom: 1px solid #323334;
}
.header__link img {
  vertical-align: bottom;
  align-items: center;
}

.header__nav h2 {
  font-weight: 700;
  font-size: 28px;
  line-height: 100%;
  color: #323334;
}
.header__link p {
  font-weight: 700;
  font-size: 16px;
  line-height: 100%;
  color: #323334;
}
</style>
