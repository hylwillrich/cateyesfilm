<template>
  <div class="myright">
    <div class="details">
      <div class="moviedetail">
        <img class="mposter" :src="moviePoster" alt="" />
        <div>
          <div class="mright">
            <h3>{{ movieName }}</h3>
            <div>
              <p>
                类型：<span class="black">{{ movieType }}</span>
              </p>
              <p>
                时长：<span class="black">{{ movieTime }}分钟</span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="yy">
        <div>
          影院：<span class="black">{{ cinema }}</span>
        </div>
        <div>
          影厅：<span class="black">{{ cinemaLocation }}</span>
        </div>
        <div>
          版本：<span class="black">{{ lanType }}</span>
        </div>
        <div>
          场次：<span class="red">{{ cinemaTime }}</span>
        </div>
        <div>
          票价：<span class="black">￥{{ price }}/张</span>
        </div>
      </div>

      <div class="ticket_info">
        <div>
          座位：<span
            class="ticket"
            v-for="(item, index) in localseat"
            :key="index"
            >{{ item.row }}排{{ item.column }}座</span
          >
        </div>
        <div>
          总价：<span class="price_tot">￥{{ totprice }}</span>
        </div>
      </div>
    </div>

    <el-button
      type="danger"
      round
      class="btn btn_top"
      :disabled="btnChangeEnable"
      @click="toPay"
      >确认选座</el-button
    >
  </div>
</template>

<script>
import bus from "@/components/bus/index.js";
export default {
  data: function () {
    return {
      localseat: [],
      flag: 0,
      btnChangeEnable: true,
      moviePoster: "", //电影海报
      movieName: "", //电影名称
      movieType: "", //电影类型
      movieTime: "", //电影总时长
      price: 1,
      cinema: "", //电影院名称
      cinemaLocation: "", //影厅
      lanType: "", //版本
      cinemaTime: "", //场次

      // 存到order表中的播放电影
      orderMovieTime: "",
      orderMovieDate: "",
      uptime: "",
      cinemaID: "",
      movieID: "",
    };
  },
  methods: {
    // 获取左边座位表传来的座位号，存入数组中在界面做展示
    showSeats(row, column) {
      if (this.localseat.length == 0) {
        this.localseat.push({
          row: row,
          column: column,
        });
      } else {
        for (let i = 0; i < this.localseat.length; i++) {
          if (
            this.localseat[i].row == row &&
            this.localseat[i].column == column
          ) {
            this.flag = 1;
            this.localseat.splice(i, 1);
          }
        }
        if (this.flag != 1) {
          this.localseat.push({
            row: row,
            column: column,
          });
          this.flag = 0;
        } else {
          this.flag = 0;
        }
      }

      // 存到客户端中，方便获取
      localStorage.setItem("arrSeats", JSON.stringify(this.localseat));
    },
    // 跳转路由去支付界面
    toPay() {
      this.$http
        .post("/insertOrderList", {
          totMoney: this.totprice,
          moviePoster: this.moviePoster,
          movieName: this.movieName,
          cinemaName: this.cinema,
          cinemaLocation: this.cinemaLocation,
          seat: this.localseat,
          MovieTime: this.orderMovieTime,
          MovieDate: this.orderMovieDate,
        })
        .then((res) => {
          console.log(res);
          localStorage.setItem("orderNumber", res.data.orderNumber);
        })
        .catch(function (error) {
          console.log(error);
        });
      this.$router.push("/pay");
      // localStorage.setItem("min", 13);
      localStorage.setItem("min", 1);

      // localStorage.setItem("sec", 59);
      localStorage.setItem("sec", 3);
      // 存储电影票的相关信息
      sessionStorage.setItem(
        "film",
        JSON.stringify({
          movieName: this.movieName,
          cinemaTime: this.cinemaTime,
          cinema: this.cinema,
          totprice: this.totprice,
        })
      );
    },
  },
  watch: {
    // 根据是否选座，控制确定支付按钮的禁用和启用
    localseat() {
      if (this.localseat.length != 0) {
        this.btnChangeEnable = false;
      } else {
        this.btnChangeEnable = true;
      }
    },
  },
  computed: {
    // 计算总票价
    totprice() {
      if (this.localseat.length == 0) {
        return "0";
      } else {
        return (this.price * this.localseat.length).toFixed(1);
      }
    },
  },

  mounted() {
    // this.uptime = this.$route.query.uptime;
    // this.cinemaID = this.$route.query.cinemaID;
    // this.movieID = this.$route.query.movieID;
    // sessionStorage.setItem("list.uptime", this.uptime);
    // sessionStorage.setItem("list.cinemaID", this.cinemaID);
    // sessionStorage.setItem("list.movieID", this.movieID);
    this.$http
      .post("/getSelectedList", {
        Time: this.$route.query.uptime,
        cinemaID: this.$route.query.cinemaID,
        movieID: this.$route.query.movieID,
      })
      .then((res) => {
        console.log(res);
        let response = res.data;
        this.moviePoster = response.movie.moviePoster;
        this.movieName = response.movie.movieName;
        this.movieType = response.movie.movieType;
        this.movieTime = response.movie.movieTime;
        this.cinema = response.cinema.cinemaName;

        this.price = response.results.price;
        this.cinemaLocation = response.results.cinemaLocation;
        this.lanType = response.results.languageType;
        this.cinemaTime =
          response.results.Date.substr(5, 5) +
          "\xa0\xa0" +
          response.results.Time.substr(0, 5);
        this.orderMovieDate = response.results.Date.substr(0, 10);
        this.orderMovieTime = response.results.Time.substr(0, 5);
      })
      .catch(function (error) {
        console.log(error);
      });

    // 将接收左边兄弟传过来的座位
    bus.$on("showseats", this.showSeats);
    localStorage.setItem("arrSeats", []);
  },
};
</script>

<style scoped>
.myright {
  position: absolute;
  right: 0;
  width: 380px;
  height: 600px;
  border: 1px solid #e5e5e5;
  background-color: #f9f9f9;
  border-left: transparent;
}
.details {
  text-align: left;
  margin-left: 20px;
  margin-top: 20px;
}
.details div {
  margin-bottom: 9px;
  font-size: 14px;
  color: #999;
}

.ticket {
  cursor: default;
  position: relative;
  font-size: 12px;
  color: #f03d37;
  display: inline-block;
  width: 60px;
  height: 30px;
  line-height: 30px;
  text-align: center;
  margin: 0 12px 10px 0;
  background: url("../../../../public/img_seat/ticket.png") no-repeat;
}
.ticket_info {
  padding: 20px 0 10px;
  border-top: 1px dashed #e5e5e5;
  border-bottom: 1px dashed #e5e5e5;
}
.price_tot {
  font-size: 24px;
  color: #f03d37;
}
.btn_top {
  margin-top: 20px;
}
.black {
  color: #151515;
}
.red {
  color: #f03d37;
}
.moviedetail {
  display: flex;
}
h3 {
  font-size: 20px;
  font-weight: 700;
  color: #333;
  margin: 0 0 14px;
}
.mposter {
  width: 115px;
  height: 158px;
  border: 2px solid #fff;

  box-shadow: 0 2px 7px 0 hsla(0, 0%, 53%, 0.5);
  /* float: left; */
}
.mright {
  margin-left: 20px;
}
p {
  font-size: 12px;
  margin-bottom: 4px;
}
.yy {
  margin-top: 20px;
}
</style>