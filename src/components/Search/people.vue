<template>
  <div class="peoplebox">
    <div
      class="left"
      style="margin-bottom: 20px"
      v-for="item in peopleArr"
      :key="item.stuffID"
      @click="people"
    >
      <img :src="item.stuffPoster" style="width: 160px; height: 220px" />
      <div>
        <div class="movietitle">{{ item.stuffName }}</div>
        <div class="sells">{{ item.follow }}</div>
        <div class="sells">{{ item.works }}</div>
        <div class="sells">{{ item.stuffIdentity }}</div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      // peopleArr: [],
      arr: [],
      kw: "",
    };
  },
  mounted() {
    this.$http.get("/SearchPeople").then((response) => {
      for (let i = 0; i < response.data.length; i++) {
        this.arr.push(response.data[i]);
      }
    });
  },
  methods: {
    people() {
      this.$router.push({
        path: "/Search",
        query: { stuffName: this.stuffName },
      });
    },
  },
  computed: {
    //查询
    peopleArr() {
      this.kw = this.$route.query.keyw.trim();
      if (this.kw) {
        return this.arr.filter((item) => {
          return item.stuffName.includes(this.kw);
        });
      }
    },
  },
};
</script>
<style>
.peoplebox {
  margin-top: 20px;
  column-count: 2;
  column-width: 440px;
  margin-left: 50px;
}
</style>