<template>
  <div class="flimbox">
    <div
      class="left"
      style="margin-bottom: 20px"
      v-for="item in filmArr"
      :key="item.movieID"
      @click="film(item.movieID)"
    >
      <img :src="item.moviePoster" style="width: 160px; height: 220px" />
      <div>
        <div class="movietitle">{{ item.movieName }}</div>
        <div class="sells">{{ item.point }}</div>
        <div class="sells">{{ item.movieType }}</div>
        <div class="sells">{{ item.movieTime上映时间 }}</div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      arr: [],
    };
  },
  mounted() {
    this.$http.get("SearchFilm").then((response) => {
      for (let i = 0; i < response.data.length; i++) {
        this.arr.push(response.data[i]);
      }
    });
  },
  methods: {
    film(el) {
     this.$router.replace(`/movieinfo?movieID=${el}`);
    },
  },
  computed: {
    //查询
    filmArr() {
      this.kw = this.$route.query.keyw.trim();
      if (this.kw) {
        return this.arr.filter((item) => {
          return item.movieName.includes(this.kw);
        });
      }
    },
  },
};
</script>
<style>
.flimbox {
  margin-top: 20px;
  column-count: 2;
  column-width: 440px;
  margin-left: 50px;
}
#wu {
  height: 25px;
  margin: auto;
  font-size: 18px;
}
</style>