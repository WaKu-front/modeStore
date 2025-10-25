<template>
  <button :class="class">{{ text }}</button>
</template>

<script>
export default {
  data() {
    return { class: "", text: "" };
  },
  props: ["classView"],
  watch: {
    classView: {
      immediate: true,
      handler(newVal) {
        this.class = newVal;
        this.text =
          this.class === "VN"
            ? "VIEW NOW"
            : this.class === "VD"
            ? "VIEW DETAILS"
            : this.class === "VA white"
            ? "VIEW ALL"
            : "";
      },
    },
  },
};
</script>

<style>
button {
  font-weight: 700;
  font-size: 14px;
  line-height: 100%;
  padding: 16px;
  cursor: pointer;
  background: transparent;
  border: 1px solid #323334;
}
.VA.white {
  color: #ffffff;
  border: 1px solid #ffffff;
}
</style>
