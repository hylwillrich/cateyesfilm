<template>
  <div class="settime">
    <div class="settime_inner">
      <img :src="imgSrc[0]" alt="" class="pagimg" />
      <div class="settime_count">
        <p>
          请在 <span class="min">{{ min }}</span> 分钟<span class="sec">{{
            sec
          }}</span>
          秒内完成支付
        </p>
        <p class="tips">
          超时订单会自动取消，如遇支付问题，请致电猫眼客服：1010-5335
        </p>
      </div>
    </div>
    <p class="warning">
      <img :src="imgSrc[1]" alt="" class="warnimg" />
      请仔细核对场次信息，出票后将
      <span class="attention" style="color: #faaf00"> 无法退票和改签</span>
    </p>

    <el-button type="text" @click="open"></el-button>
  </div>
</template>

<script>
import pagImg from "../../assets/img_pay/pag.png";
import warnImg from "../../assets/img_pay/warn.png";
import bus from "../bus/index.js";

export default {
  data: function () {
    return {
      imgSrc: [pagImg, warnImg],
      min: 1,
      sec: 1,
      timer: null,
      isShow: false,
      uptime: "",
      cinemaID: "",
      movieID: "",
    };
  },
  methods: {
    // 删除订单信息
    iKnow() {
      this.$http
        .post("/delOrderList", {
          orderNumber: localStorage.getItem("orderNumber"),
        })
        .then((res) => {
          console.log(res);
        })
        .catch(function (error) {
          console.log(error);
        });
      localStorage.clear();
      sessionStorage.removeItem("uporder");
         this.$router.go(-1);

      // this.uptime = sessionStorage.getItem("list.uptime");
      // this.cinemaID = sessionStorage.getItem("list.cinemaID");
      // this.movieID = sessionStorage.getItem("list.movieID");

      // this.$router.push(
      //   `/chooseSeat/?cinemaID=${this.cinemaID}&movieID=${this.movieID}&uptime=${this.uptime}`
      // );
    },
    open() {
      this.$alert(
        ` <div >
      <p class="tip">支付超时，该订单已失效，请重新购买</p>
    </div>`,
        {
          confirmButtonText: "确定",
          confirmButtonClass: "confirmBtn",
          dangerouslyUseHTMLString: true,
          center: true,
          type: "warning",
        }
      ).then(() => {
        console.log(111);
        this.iKnow();
      });
    },
  },

  mounted() {
    // 继续计时
    this.min = localStorage.getItem("min");
    this.sec = localStorage.getItem("sec");
    // 如果取出来的分秒大于0 说明还可以继续倒计时

    if (this.min >= 0 && this.sec >= 0) {
      this.timer = setInterval(() => {
        if (sessionStorage.getItem("uporder") == 1) {
          clearInterval(this.timer);
        } else {
          this.sec--;
          if (this.sec <= 0 && this.min <= 0) {
            clearInterval(this.timer);
            this.open();
            console.log("定时器已经清除");
          }
          if (this.sec == -1) {
            // this.sec = 59;
            this.sec = 10;
            this.min--;
          }
          // 存取随时的分秒
          localStorage.setItem("min", this.min);
          localStorage.setItem("sec", this.sec);
        }
      }, 1000);
    }
  },
};
</script>

<style>
.confirmBtn {
  color: #fff !important;
  background-color: #f03d37 !important;
  border-color: #f03d37 !important;
}
.settime {
  width: 1200px;
  margin: 0 auto;
}
.settime_inner {
  position: relative;
  width: 100%;
  height: 90px;
  padding-top: 20px;
  margin-bottom: 40px;
  background-color: #fff3f3;
}
.pagimg {
  position: absolute;
  left: 30px;
  top: 50%;
  margin-top: -20px;
  vertical-align: middle;
}
.warnimg {
  width: 12px;
  height: 12px;
  vertical-align: middle;
}
.settime_count {
  position: absolute;
  margin-left: 85px;
  margin-top: -3px;
}
p {
  text-align: left;
  margin-top: 0;
}
.tips {
  font-size: 14px;
  color: #f03d37;
}
.tip {
  font-size: 14px;
  color: #666;
  margin-bottom: 26px;
  margin-top: 12px;
  text-align: center;
}
.min,
.sec {
  font-size: 32px;
  color: #f03d37;
  margin: 0 5px;
}
.warning {
  font-size: 12px;
  color: #666;
  background-size: 12px;
  background-position-y: 2px;
  margin-bottom: 8px;
}
</style>