<template>
  <div>
    <div class="nav">
      <img :src="maoyanLOGO" alt="" />
    </div>
    <div class="main">
      <div class="aside">
        <img :src="maoyan" alt="" />
      </div>
      <div class="login">
        <span class="logintype">
          <a @click="changeLoginType">手机动态码登录</a>
          账号登录</span
        >
        <div class="phone">
          <span class="area">
            <span>+86 > </span>
          </span>
          <input type="text" placeholder="手机号" v-model="phone" />
        </div>

        <div class="passw" v-show="showinput == 1">
          <input type="password" placeholder="密码" v-model="password" />
        </div>

        <div class="sendedcode" v-show="showinput == 2">
          <input type="text" placeholder="动态码" v-model="sendedcode" />
          <button @click="sendcode">获取手机动态码</button>
        </div>

        <div class="forget">
          <a href="">忘记密码?</a>
        </div>
        <br />

        <button type="button" @click="login">登录</button>
        <p class="register">还没有账号? <a href="/register">免费注册</a></p>

        <div class="agree">
          <input type="checkbox" v-model="permit" />
          <div class="content">
            我已阅读并同意
            <a href="">《美团用户协议》</a>
            <a href="">《隐私政策》</a>
            ,并授权使用该美团账号信息(如昵称、头像、收货地址)进行统一管理
          </div>
        </div>
      </div>
    </div>

    <br /><br />
    <div class="footer">
      <p>
        ©
        <span>2022</span>
        <a href="">美团网团购</a>
        meituan.com
        <a href="">京ICP证070791号</a>
        京公网安备11010502025545号
      </p>
    </div>
  </div>
</template>

<script>
import maoyanLOGO from "../../assets/maoyanLOGO.png";
import maoyan from "../../assets/maoyan.png";
export default {
  data: function () {
    return {
      maoyanLOGO: maoyanLOGO,
      maoyan: maoyan,
      phone: "",
      password: "",
      permit: "",
      sendedcode: "",
      showinput: 1,
    };
  },
  methods: {
    login() {
      if (this.showinput == 1 && this.permit == true) {
        this.$http
          .post("/login", {
            phone: this.phone,
            password: this.password,
          })
          .then((res) => {
            if (res.data.code == 1) {
              alert("登录成功,3s后跳转到首页");
              setTimeout(() => {
                location.href = "/HomePage";
              }, 2000);
            } else if (res.data.code == -1) {
              alert("此账号不存在");
              location.href = "/login";
            } else if (res.data.code == -2) {
              alert("密码错误");
              location.href = "/login";
            }
          });
      } else if (this.showinput == 2 && this.permit == true) {
        this.$http
          .post("/loginbycode", {
            phone: this.phone,
            code: this.sendedcode,
          })
          .then((res) => {
            console.log(res);
            if (res.data.code == 1) {
              alert("登录成功,3s后跳转到首页");
              setTimeout(() => {
                location.href = "/Userinfo";
              }, 2000);
            } else if (res.data.code == -1) {
              alert(res.data.data);
              location.href = "/register";
            } else if (res.data.code == -2) {
              alert("验证码错误或已过期");
            }
          });
      } else if (this.permit != true) {
        alert("请先阅读并同意 《美团用户协议》《隐私政策》");
      }
    },
    changeLoginType(event) {
      if (event.target.innerHTML == "手机动态码登录") {
        event.target.innerHTML = "普通方式登录";
        this.showinput = 2;
      } else if (event.target.innerHTML == "普通方式登录") {
        event.target.innerHTML = "手机动态码登录";
        this.showinput = 1;
      }
    },
    sendcode() {
      this.$http
        .post("/sendcode", {
          userphone: this.phone,
        })
        .then((res) => {
          console.log(res);
        });
    },
  },
};
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  color: #666;
}
.nav {
  position: relative;
  width: 980px;
  height: 40px;
  margin: 40px auto 30px;
}
.nav img {
  position: absolute;
  left: 0;
  top: 0;
}
.main {
  margin: 0 auto 70px;
  width: 980px;
}
.main .aside {
  float: left;
  height: 370px;
  margin: 0 115px 0 0;
  width: 480px;
}
.main .login {
  float: left;
  padding-top: 0;
  margin: 0 auto;
  background: #fff;
  display: block;
  width: 270px;
}
.main .login .logintype {
  font-weight: 400;
  color: #666;
}
.main .login .logintype a {
  position: relative;
  padding-right: 16px;
  color: #666;
  float: right;
  font-size: 12px;
  cursor: pointer;
  text-decoration: none;
}
.phone {
  box-sizing: border-box;
  width: 100%;
  padding: 0;
  border: 1px solid #aaa;
  background-color: #fff;
  margin: 8px 0;
  overflow: hidden;
  display: flex;
  align-items: center;
}
.phone .area {
  color: #646464;
  display: inline-block;
  text-decoration: none;
}
.phone input {
  width: 180px;
  padding-left: 5px;
  border: none;
  max-width: 200px !important;
  line-height: 28px;
  vertical-align: top;
  height: 28px;
  padding: 5px;
}
.passw {
  padding-left: 0;
  padding-bottom: 8px;
  position: relative;
  display: block;
}
.passw input {
  width: 230px;
  border-color: #999;
  height: 28px;
  padding: 5px;
  border: 1px solid #aaa;
  line-height: 28px;
  vertical-align: top;
  padding-left: 33px;
}
.sendedcode {
  padding-left: 0;
  padding-bottom: 8px;
  position: relative;
}
.sendedcode input {
  width: 230px;
  border-color: #999;
  height: 28px;
  padding: 5px;
  border: 1px solid #aaa;
  line-height: 28px;
  vertical-align: top;
  padding-left: 33px;
}
.sendedcode button {
  background: transparent;
  color: #666;
  float: right;
  padding: 0;
  width: 40%;
  height: 20px;
  font-size: 12px;
  display: block;
  font-weight: 500;
  position: absolute;
  right: 0px;
  top: 10px;
}
input:focus {
  outline: 0;
}
.forget {
  padding: 8px 0 12px 110px;
  padding-top: 0;
  font-size: 12px;
  padding-left: 0;
  padding-bottom: 8px;
  position: relative;
}
.forget a {
  float: right;
  color: #ec454a;
  text-decoration: none;
}
button {
  width: 100%;
  border: #e02025;
  color: #fff;
  background: linear-gradient(to bottom, #ec454a 0, #e02025 100%);
  display: inline-block;
  vertical-align: middle;
  padding: 7px 20px 6px;
  font-size: 14px;
  font-weight: 700;
  -webkit-font-smoothing: antialiased;
  line-height: 1.5;
  letter-spacing: 0.1em;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
}
.register {
  color: #666;
  display: block;
  float: left;
  font-size: 14px;
  margin-top: 10px;
}
.register a {
  color: #ec454a;
  text-decoration: none;
}
.agree {
  width: 100%;
  height: 100px;
  padding-top: 30px;
  font-size: 14px;
  display: flex;
}
.agree input {
  width: 80px;
  height: 15px;
}
.agree a {
  color: red;
  text-decoration: none;
}
.agree .content {
  white-space: pre-line;
}
.footer p {
  margin: 0 auto 30px;
  width: 980px;
  color: #ccc;
  clear: both;
  font-size: 12px;
  font-family: initial;
}
.footer p span {
  color: #ccc;
}
.footer a {
  color: #ccc;
  text-decoration: none;
}
</style>