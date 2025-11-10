<template>
  <div class="main">
    <myLeft></myLeft>
    <myRight v-on="$listeners"></myRight>
  </div>
</template>

<script>
import myLeft from "./left/my-left.vue";
import myRight from "./left/my-right.vue";

export default {
  components: { myLeft, myRight },
};
</script>

<style scoped>
.main {
  width: 1200px;
  position: relative;
  margin: 40px 0;
  text-align: center;
}
</style>

