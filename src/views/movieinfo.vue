<template>
  <div class="movieinfo">
    <moviebanner></moviebanner>
    <div class="content">
      <left></left>
      <right> </right>
    </div>
  </div>
</template>

<script>
import moviebanner from "../components/yf/moviebanner.vue";
import left from "../components/yf/contentLeft.vue";
import right from "../components/yf/contentRight.vue";

export default {
  components: { moviebanner, left, right },
  mounted() {
    console.log(this.$route.query.movieID);
  },
};
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
}
/* .movieinfo{
    width: 1200px;
} */
.content {
  width: 1400px;
  margin: 0 auto;
  margin-top: 80px;
  /* background-color: lightcoral; */
}
</style>