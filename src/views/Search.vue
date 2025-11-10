<template>
  <div>
    <div style="height: 155px; background-color: #47464a">
      <div class="Search-box">
        <div style="margin: 0 auto; width: 630px; height: 120px">
          <input
            type="text"
            placeholder="找影视剧、影人、影院"
            class="Search-inp"
            v-model="keys"
            @keyup.enter="mySearch"
          />
          <img src="../assets/搜索.png" class="ssimg" @click="mySearch" />
        </div>
        <div class="Search-to" @click="point">
          <div :class="{ 'search-title': true, 'search-focus': status == 0 }">影视剧</div>
          <div :class="{ 'search-title': true, 'search-focus': status == 1 }">影人</div>
          <div :class="{ 'search-title': true, 'search-focus': status == 2 }">影院</div>
        </div>
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      keys: "",
      kws: "",
      status: 0,
    };
  },
  mounted() {
    this.kw();
    this.mySearch();
  },
  methods: {
    mySearch() {
      this.$router.push({ path: "/Search/film", query: { keyw: this.keys } });
    },
    kw() {
      this.keys = this.$route.query.keyw;
    },
    point(event) {
      if (event.target.innerHTML == "影视剧") {
        this.status = 0;
        this.$router.push({ path: "/Search/film", query: { keyw: this.keys } });
      } else if (event.target.innerHTML == "影人") {
        this.status = 1;
        this.$router.push({
          path: "/Search/people",
          query: { keyw: this.keys },
        });
      } else if (event.target.innerHTML == "影院") {
        this.status = 2;
        this.$router.push({
          path: "/Search/SearchCinema",
          query: { keyw: this.keys },
        });
      }
    },
  },
  watch: {
    $route(to, from) {
      this.keys = this.$route.query.keyw;
    },
  },
};
</script>
<style scoped>
.Search-box {
  width: 980px;
  margin: 0 auto;
}
.Search-inp {
  margin-top: 40px;
  margin-bottom: 30px;
  font-size: 16px;
  width: 630px;
  height: 50px;
  padding-left: 20px;
  border-radius: 30px;
}
.Search-inp:focus {
  outline: none;
}
.ssimg {
  height: 30px;
  width: 30px;
  position: relative;
  top: -75px;
  left: 610px;
}
.Search-to {
  margin: 0 auto;
  height: 35px;
  width: 500px;
  display: flex;
  justify-content: space-evenly;
}

.search-title {
  font-size: 18px;
  color: #999;
  text-decoration: none;
}
.search-title:hover {
  color: #fff;
}
.search-focus {
  color: #ef4238;
}
</style>