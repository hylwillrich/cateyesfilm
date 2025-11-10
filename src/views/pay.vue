<template>
  <div class="pay">
    <payStep></payStep>
    <setTime></setTime>
    <payTable></payTable>
  </div>
</template>

<script>
import payStep from "@/components/pay/paySteps.vue";
import setTime from "@/components/pay/setTime.vue";
import payTable from "@/components/pay/payTable.vue";
import bus from "@/components/bus/index.js";
export default {
  data: function () {
    return {};
  },

  mounted() {},
  components: { payStep, setTime, payTable },
};
</script>

<style scoped>
.pay {
  margin: 0 auto;
  width: 1200px;
  display: block;
}
</style>