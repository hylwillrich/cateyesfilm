<template>
  <div>
    <div class="header">
      <img :src="maoyanLOGO" alt="" />
    </div>
    <div class="content">
      <div class="mycontent">
 <div class="phone input">
        <span>手机号</span>
        <input type="text" v-model="phone" />
        <span class="advice" v-if="phoneRule">请输入正确的手机号码</span>
      </div>
      <div class="send">
        <button type="button" @click="sendcode">免费获取短信动态码</button>
      </div>
      <div class="code input">
        <span>短信动态码</span>
        <input type="text" v-model="code" />
        <span class="advice" v-if="codeRule">请输入短信动态码</span>
      </div>
      <div class="password1 input">
        <span>创 建 密 码</span>
        <input type="password" v-model="password1" />
        <span class="advice" v-if="password1Rule">请输入填写密码</span>
      </div>
      <div class="password2 input">
        <span>确 认 密 码</span>
        <input type="password" v-model="password2" />
        <span class="advice" v-if="password2Rule">请再次输入密码</span>
        <span class="advice" v-if="passwordsRule">两次输入的密码不一致</span>
      </div>
      <button class="registerin" @click="register">完成注册</button>
      </div>
     
    </div>

    <div class="agree">
      <input type="checkbox" v-model="permit" />
      <div >
        我已阅读并同意
        <a href="">《美团用户协议》</a>
        <a href="">《隐私政策》</a>
        ,并授权使用该美团账号信息(如昵称、头像、收货地址)进行统一管理
      </div>
    </div>
  </div>
</template>

<script>
import maoyanLOGO from "../../assets/maoyanLOGO.png";
export default {
  data: function () {
    return {
      maoyanLOGO: maoyanLOGO,
      phone: "",
      code: "",
      password1: "",
      password2: "",
      permit: false,
      phoneRule: false,
      codeRule: false,
      password1Rule: false,
      password2Rule: false,
      passwordsRule: false,
    };
  },
  methods: {
    sendcode() {
      this.$http
        .post("/sendcode", {
          userphone: this.phone,
        })
        .then((res) => {
          console.log(res);
        });
    },
    register() {
      if (this.permit == false) {
        alert("请先阅读并同意 《美团用户协议》《隐私政策》");
      } else {
        this.$http
          .post("/register", {
            phone: this.phone,
            password: this.password2,
            code: this.code,
          })
          .then((res) => {
            console.log(res);
            alert(res.data.data);
            if (res.data.data == "注册成功") {
              location.href = "/login";
            }
          });
      }
    },
  },
  watch: {
    phone() {
      if (this.phone.length != 11) {
        this.phoneRule = true;
      } else {
        this.phoneRule = false;
      }
    },
    code() {
      if (this.code.length == 0 || this.code.length == undefined) {
        this.codeRule = true;
      } else {
        this.codeRule = false;
      }
    },
    password1() {
      if (this.password1.length == 0) {
        this.password1Rule = true;
      } else {
        this.password1Rule = false;
      }
    },
    password2() {
      if (this.password2.length == 0) {
        this.password2Rule = true;
      } else {
        this.password2Rule = false;
      }
    },
    passwords() {
      if (this.password1 != this.password2) {
        this.passwordsRule = true;
      } else {
        this.passwordsRule = false;
      }
    },
  },
};
</script>

<style scoped>
.mycontent{
position: absolute;
margin-left: 480px;
}

.agreetxt{
  margin-top: 300px;
}
* {
  margin: 0;
  padding: 0;
  font-size: 14px;
}
input {
  width: 230px;
  border-color: #999;
  height: 20px;
  padding: 5px;
  border: 1px solid #aaa;
  line-height: 28px;
  vertical-align: top;
  padding-left: 5px;
}
input:focus {
  outline: none;
}
.header {
  width: 100%;
  border-bottom: 2px solid red;
}
.header img {
  position: relative;
  right: 20%;
}
.content {
  width: 80%;
  margin: 0 auto;
  margin-top: 20px;
  position: relative;
}
.content .input {
  padding-left: 0;
  padding-bottom: 8px;
  position: relative;
  display: block;
  height: 30px;
  line-height: 30px;
  margin: 10px 0;
}
.input span {
  padding: 0 10px;
}
.content .phone {
  margin-left: 26px
}
.registerin {
  width: 242px;
    border: #e02025;
    color: #fff;
    background: linear-gradient(to bottom, #ec454a 0, #e02025 100%);
    display: inline-block;
    vertical-align: middle;
    padding: 7px 20px 6px;
    font-size: 14px;
    font-weight: 700;
    line-height: 1.5;
    letter-spacing: 0.1em;
    text-align: center;
    text-decoration: none;
    cursor: pointer;
    margin-right: 44px;
    margin-left: 63px;
    margin-top: 26px;
}
.send {
  background-color: white;
}
.send button {
  background-color: transparent;
  border: none;
  color: #fe8c00;
  cursor: pointer;
  padding-right: 100px;
  margin-left: 86px
}
.agree {
 width: 340px;
  height: 100px;
  font-size: 14px;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  margin: 0 auto;
 
  margin-top: 330px;
  padding-right: 186px;
}
.agree input {
  width: 40px;
  height: 15px;
  margin-top: 20px;
}
.agree a {
  color: red;
  text-decoration: none;
}
.agree .content {
  white-space: pre-line;
}
.advice {
  color: grey;
  font-size: 12px;
  position: relative;
  right: 0;
}
</style>