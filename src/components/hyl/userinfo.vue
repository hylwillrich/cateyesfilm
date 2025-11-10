<template>
  <div>
    <div class="main">
      <div class="sidelist">
        <div class="person">个人中心</div>
        <button
          type="button"
          @click="changeP"
          :class="{ active: isRed == 1 }"
        >我的订单</button>
        <button
          type="button"
          @click="changeP"
          :class="{ active: isRed == 2 }"
        >基本信息</button>

        <button type="button" @click="exit">退出登录</button>
      </div>
      <div class="view">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data: function () {
    return {
      isRed: '',
    };
  },
  methods: {
    changeP(event) {
      let path;
      let a = this.$route.path;
      switch (event.target.innerHTML) {
        case "我的订单":
          this.$router.push("/userinfo/order");
          this.isRed = 1;
          break;
        case "基本信息":
          this.$router.push("/userinfo/info");
          this.isRed = 2;
          break;

      }
    },
    permission() {
      this.$http
        .get("/permission")
        .then((res) => {
          if (res.data.code == 1) {
            //已登录
            console.log("已登录");
          } else {
            console.log("未登录");
          }
        })
        .catch((err) => {
          console.log(err);
        });
    },
    exit() {
      this.$http.get("/clearsession").then((res) => {
        console.log(res);
        alert("退出登录成功");
        location.href = "/HomePage";
      });
    },
  },
  mounted() {
    this.permission();
  },
};
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
}

.active {
  color: white !important;
  background-color: red;
}

.main {
  border: 1px solid #e1e1e1;
  position: relative;
  width: 1165px;
  height: 900px;
  margin: 0 auto;
  display: flex;
  margin-top: 50px;
}

.main .sidelist {
  width: 20%;
  height: 100%;
  text-align: center;
  border-right: 1px solid #e1e1e1;
  background-color: #f4f3f4;
}

.main .sidelist .person {
  width: 100%;
  font-size: 22px;
  padding: 40px 0 30px 0;
}

.main .sidelist button {
  display: block;
  font-weight: 400;
  color: #333;
  height: 40px;
  width: 100%;
  line-height: 40px;
  font-size: 16px;
  text-decoration: none;
  border: none;
}
.view {
  width: 80%;
  height: 100%;
  padding-left: 25px;
}
button {
  cursor: pointer;
}
</style>