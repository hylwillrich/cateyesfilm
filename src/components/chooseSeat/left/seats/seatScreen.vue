<template>
  <div>
    <div class="seatMap">
      <img :src="imgSrc" alt="" />
      <div class="screen_txt">银幕中央</div>
      <div class="screenLine"></div>
    </div>
  </div>
</template>

<script>
import screenimg from "../../../../../public/img_seat/screen.png";
export default {
  data: function () {
    return {
      imgSrc: screenimg,
    };
  },
};
</script>

<style>
.screen_txt {
  font-size: 16px;
  color: #666;
}
</style>