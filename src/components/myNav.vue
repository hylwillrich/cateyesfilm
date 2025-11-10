<template>
  <div id="app">
    <!-- 导航栏 -->
    <nav>
      <div
        style="
          width: 1200px;
          display: flex;
          justify-content: space-evenly;
          margin: 0 auto;
        "
      >
        <div class="logo">
          <img src="../assets/cateye.png" style="margin-right: 50px" />
        </div>
        <!-- 地区-->
        <!-- <el-dropdown style="margin-top: 5px">
          <span class="el-dropdown-link">
            地区<i class="el-icon-arrow-down el-icon--right"></i>
          </span>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item>重庆</el-dropdown-item>
            <el-dropdown-item>四川</el-dropdown-item>
            <el-dropdown-item>成都</el-dropdown-item>
            <el-dropdown-item>深圳</el-dropdown-item>
            <el-dropdown-item>广东</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown> -->

        <div class="navbox" @click="point">
          <div :class="{ navtilie: true, 'navtilie-focus': status == 0 }">首页</div>
          <div :class="{ navtilie: true, 'navtilie-focus': status == 1 }">电影</div>
          <div :class="{ navtilie: true, 'navtilie-focus': status == 2 }">影院</div>
        </div>
        <!-- 收搜 -->
        <div style="display: flex">
          <input
            type="text"
            placeholder="请输入影片名、主演"
            class="search"
            v-model="keys"
            @keyup.enter="navSearch"
          />
          <div @click="navSearch">
            <img src="../assets/搜索.png" class="Searchimg" />
          </div>
        </div>
        <div @click="login" style="cursor: pointer">
          <img :src="icon" class="userimg" />
          <!-- <span>{{name}}</span> -->
        </div>
      </div>
    </nav>
    <div style="height: 80px"></div>
    <!-- 页面渲染 -->
    <router-view></router-view>
  </div>
</template>
<script>
import moren from "../assets/moren.png";
export default {
  data() {
    return {
      keys: "",
      keyw: {},
      icon: moren,
      code: "",
      status: 0,
      id: "",
    };
  },
  mounted() {
    this.perimiticon();
    this.status=sessionStorage.getItem('status')

  },
  methods: {
    navSearch() {
      if (this.keys) {
        this.$router.push({ path: "/Search", query: { keyw: this.keys } });
        this.keys = "";
        console.log("aaa");
      }
    },
    login() {
      if (this.code == -1) {
        location.href = "/login";
      } else if (this.code == 1) {
        location.href = "/userinfo/info";
      }else if(this.code == 'admin'){
        location.href = '/userinfo/maMovie';
      }
    },
    perimiticon() {
      // this.$store.dispatch("acsetId");
      // console.log(this.$store.state.userID);]
      this.$http.get("/permission").then((res) => {
        this.code = res.data.code;
        if (res.data.code == 1) {
          console.log("已登录");
          this.$http.get("/getinfo").then((res) => {
            console.log(res);
            if (res.data.data.icon == null) {
              this.icon = moren;
            } else {
              this.icon = res.data.data.icon;
            }
          });
        } else {
          console.log("未登录");
        }
      });
    },
    point(event) {
      if (event.target.innerHTML == "首页") {
        this.status = 0;
        sessionStorage.setItem('status',this.status)

        this.$router.push("/HomePage");
      } else if (event.target.innerHTML == "电影") {
        this.status = 1;
        this.$router.push("/films?showType=1");
        sessionStorage.setItem('status',this.status)

      } else if (event.target.innerHTML == "影院") {
        this.status = 2;
        this.$router.push("/cinema");
      sessionStorage.setItem('status',this.status)

      }
    },
  },
  watch: {},
};
</script>
<style lang="scss">
* {
  margin: 0;
  padding: 0;
}
#app {
  margin: 0 auto;
}
nav {
  position: fixed;
  top: 0;
  z-index: 999;
  line-height: 65px;
  width: 100%;
  background-color: #fff;
  border-bottom: 1px solid #d8d8d8;
  // display: flex;
  // justify-content: space-evenly;
}
.navbox {
  width: 50%;
  display: flex;
  justify-content: space-evenly;
}
.navtilie {
  width: 35%;
  font-size: 18px;
  color: #000;
  text-align: center;
  padding-top: 5px;
}
.navtilie:hover {
  color: #ef4238;
}
.navtilie-focus {
  color: #fff;
  background-color: #ef4238;
}

.logo {
  height: 50px;
  padding-top: 15px;
}
.el-dropdown-link {
  cursor: pointer;
  // color: #409EFF;
  font-size: 18px;
  color: #000;
}
.el-icon-arrow-down {
  font-size: 18px;
}
.search {
  height: 40px;
  line-height: 1.2;
  width: 200px;
  margin-top: 15px;
  margin-right: 50px;
  padding-left: 25px;
  border: 1px solid #ccc;
  font-size: 14px;
  border-radius: 30px;
  background-color: #faf8fa;
  overflow: hidden;
}
.search:focus {
  outline: none;
}
.Searchimg {
  height: 20px;
  width: 20px;
  position: relative;
  left: -85px;
  top: 5px;
}
.userimg {
  height: 40px;
  margin-top: 15px;
}
</style>