<template>
  <div class="myleft">
    <seatExample></seatExample>
    <seats @chooseseats="chooseSeats"></seats>
  </div>
</template>

<script>
import seatExample from "../left/seats/seatExample.vue";
import seats from "../left/seats/seats.vue";
import bus from "@/components/bus/index.js";
export default {
  data: function () {
    return {
      row: "",
      column: "",
    };
  },
  methods: {
    chooseSeats(row, column) {
      this.row = row;
      this.column = column;
      // 将选取座位的行列传给右边兄弟
      bus.$emit("showseats", this.row, this.column);
    },
  },
  components: { seatExample, seats },
};
</script>

<style scoped>
.myleft {
  position: absolute;
  left: 0;
  width: 820px;
  height: 600px;
  border: 1px solid #e5e5e5;
}
</style>