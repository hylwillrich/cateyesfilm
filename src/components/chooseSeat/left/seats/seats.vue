<template>
  <div>
    <seatScreen></seatScreen>
    <seatMap v-on="$listeners"></seatMap>
  </div>
</template>

<script>
import seatMap from "./seatMap.vue";
import seatScreen from "./seatScreen.vue";
export default {
  data: function () {
    return {};
  },
  methods: {},
  mounted() {},
  components: { seatMap, seatScreen },
};
</script>

<style>
</style>