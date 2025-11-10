<template>
  <div>
    <div
      class="cinemabox"
      v-for="item in cinemaArr"
      :key="item.movieID"
      @click="cinema"
    >
      <div class="both" style="margin-bottom: 20px">
        <div>
          <div class="movietitle">{{ item.cinemaName }}</div>
          <div style="color: #999">{{ item.cinemaAddress }}</div>
        </div>
        <div class="price">
          <h3 class="min">{{ item.min }}</h3>
          <div style="color: #999; padding-top: 5px">元起</div>
        </div>
      </div>
      <hr />
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      cinemaArr: [],
    };
  },
  mounted() {
    //影院
    this.$http.get("/SearchCinema").then((response) => {
      for (let i = 0; i < response.data.length; i++) {
        this.cinemaArr.push(response.data[i]);
      }
    });
  },
  methods: {
    cinema() {
      this.$router.push({ path: "/Search", query: { keyw: this.keys } });
    },
  },
  computed: {
    //查询
    filmArr() {
      this.kw = this.$route.query.keyw.trim();
      if (this.kw) {
        return this.arr.filter((item) => {
          return item.cinemaName.includes(this.kw);
        });
      }
    },
  },
};
</script>
<style>
.cinemabox {
  margin-top: 20px;
}
.price {
  margin: auto 0;
  /* font-size: 16px; */
  display: flex;
  flex-wrap: nowrap;
  padding-top: 10px;
}
.min {
  color: red;
  margin-top: 3px;
  font-size: 18px;
}
</style>