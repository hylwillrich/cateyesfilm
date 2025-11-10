<template>
  <div class="seatE">
    <div v-for="(item, index) in seatimg" :key="index" class="seatList">
      <img :src="item.imgsrc" alt="" /> <span>{{ item.msg }}</span>
    </div>
  </div>
</template>

<script>
import can from "../../../../../public/img_seat/can.png";
import sold from "../../../../../public/img_seat/sold.png";
import selected from "../../../../../public/img_seat/selected.png";
import cp from "../../../../../public/img_seat/cp.png";

export default {
  data: function () {
    return {
      seatimg: [
        {
          imgsrc: can,
          msg: "可选座位",
        },
        {
          imgsrc: sold,
          msg: "已售座位",
        },
        {
          imgsrc: selected,
          msg: "已选座位",
        },
        {
          imgsrc: cp,
          msg: "情侣座位",
        },
      ],
    };
  },
};
</script>

<style scoped>
.seatE {
  margin: 30px 0 30px 86px;
  display: flex;
}

.seatList {
  /* width: 64px; */
  /* display: inline-block; */
  font-size: 16px;
  color: #666;
  height: 26px;
  line-height: 26px;
  padding-left: 25px;
  margin-right: 35px;
}

img {
  vertical-align: middle;
  padding: 0px;
  margin: 0px;
}
</style>
