<template>
  <div class="six">
    <theSteps></theSteps>
    <theMain></theMain>
  </div>
</template>

<script>
import theSteps from "@/components/chooseSeat/theSteps.vue";
import theMain from "@/components/chooseSeat/theMain.vue";
import bus from "@/components/bus/index.js";
import pay from "@/views/pay.vue";

export default {
  name: "HomeView",
  data: function () {
    return {
      arr: [],
    };
  },
  methods: {
    givePayseats(arr) {
      this.arr = arr;
      console.log(arr);

      // 将选取座位的行列传给右边兄弟
      bus.$emit("payseats", this.arr);
    },
  },
  components: {
    theSteps,
    theMain,
    pay,
  },

  mounted() {
    sessionStorage.removeItem("uporder");
    console.log(this.$route);
    // 判断是否处于登录状态
    this.$http
      .get("/permission", {})
      .then((res) => {
        console.log(res);
        if (res.data.code == -1) {
          alert("去登陆");
          this.$router.push("/login");
        } else if (res.data.code == 1) {
          localStorage.setItem("userid", res.data.msg);
        }
      })
      .catch(function (error) {
        console.log(error);
      });
  },
};
</script>
<style scoped>
.six {
  margin: 0 auto;
  width: 1200px;
  height: 650px;
  display: block;
}
</style>
