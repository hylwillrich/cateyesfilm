<template>
  <div class="cinemad">
    <!-- <moviebanner v-if="ismovieID" ></moviebanner> -->
    <!-- <showcinema></showcinema> -->
    <!--  -->
    <findcinema></findcinema>
    <!-- <router-view></router-view> -->
    </div>
</template>

<script>
// import showcinema from '@/components/xc/cinemad/showcinema.vue'
import findcinema from "@/components/xc/findCinema.vue";
export default {

  components: {
    // 1. 电影院信息展示
    // 2. 电影信息展示
    // moviebanner,
    // showcinema,
    findcinema,
  },

};
</script>
<style scoped>
a {
  text-decoration: none;
}
.cinemalist-header {
  font-size: 18px;
  color: #333;
  border-left: 4px solid #f03d37;
  padding-left: 6px;
  line-height: 18px;
  margin: 0;
}
.cinema-cell {
  display: flex;
  justify-content: space-between;
  padding: 20px 0;
  border-bottom: 1px dashed #e5e5e5;
}
.cinema-info {
  display: inline-block;
  max-width: 80%;
}
.cinema-name {
  display: inline-block;
  font-size: 16px;
  line-height: 18px;
  color: #333;
  margin-bottom: 10px;
}
.cinema-name:hover {
  color: #f03d37;
}
.cinema-address {
  font-size: 14px;
  line-height: 14px;
  color: #999;
}
.cinema-tags {
  margin-top: 10px;
  font-family: PingFangSC-Regular;
  font-size: 12px;
  color: #509fc9;
  line-height: 18px;
}
.cinema-tags-item {
  display: inline-block;
  border: 0.7px solid #509fc9;
  border-radius: 3px;
  padding: 0 2px;
  margin-right: 8px;
}
.rightbuyd{
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.price {
  font-size: 12px;
  color: #999;
  line-height: 45px;
}

.red {
  color: #f03d37;
}
.price .price-num {
  font-size: 16px;
  font-weight: 700;
}
.buy-btn {
  float: right;
  width: 80px;
  height: 45px;
  line-height: 45px;
  margin-left: 36px;
  margin-right: 20px;
}
</style>
