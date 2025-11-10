<template>
  <div>
    <div class="paytable">
      <el-table
        :data="tableData"
        border
        :header-cell-style="{ textAlign: 'center' }"
        :cell-style="{ textAlign: 'center' }"
      >
        <el-table-column label="影片">
          <div>{{ movieName }}</div></el-table-column
        >
        <el-table-column label="时间">
          <div>{{ cinemaTime }}</div></el-table-column
        >
        <el-table-column label="影院">
          <div>{{ cinema }}</div></el-table-column
        >
        <el-table-column label="座位">
          <div v-for="(item, index) in getSeats" :key="index">
            <span>{{ item.row }}排{{ item.column }}座</span>
          </div>
        </el-table-column>
      </el-table>
    </div>
    <div class="paysubmit">
      <div class="price_wrapper">
        实际支付 :
        <span class="price">￥{{ totprice }}</span>
      </div>
      <el-button type="danger" round class="btn" @click="surePay"
        >确认支付</el-button
      >
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      getSeats: [],
      getMovie: [],
      tableData: [{}],
      movieName: "",
      cinemaTime: "",
      cinema: "",
      totprice: "",
      dsqTimer: "",
    };
  },
  mounted() {
    this.getSeats = JSON.parse(localStorage.getItem("arrSeats"));
    this.getMovie.push(JSON.parse(sessionStorage.getItem("film")));
    console.log(this.getMovie);
    for (let i = 0; i < this.getMovie.length; i++) {
      this.movieName = this.getMovie[i].movieName;
      this.cinemaTime = this.getMovie[i].cinemaTime;
      this.cinema = this.getMovie[i].cinema;
      this.totprice = this.getMovie[i].totprice;
    }
  },
  methods: {
    // 更新支付状态
    surePay() {
      this.$http
        .post("/updateOrderStatus", {
          orderNumber: localStorage.getItem("orderNumber"),
        })
        .then((res) => {
          console.log(res);
          if (res.data.code == 1) {
            localStorage.clear();
            sessionStorage.setItem("uporder", 1);
          }
        })
        .catch(function (error) {
          console.log(error);
        });
      alert("支付成功");
      location.href = "/userinfo/order";
    },
  },
};
</script>

<style scoped>
.paytable {
  width: 1200px;
  margin: 0 auto;
  text-align: center;
  border: 1px solid #e5e5e5;
  border-spacing: 0;
  margin-bottom: 60px;
}
.el-table {
  text-align: center;
}
.price {
  font-size: 36px;
  color: #f03d37;
}
.paysubmit {
  text-align: right;
  margin-right: 70px;
}

.price_wrapper {
  font-size: 14px;
  color: #333;
  margin-bottom: 17px;
}
.btn {
  width: 190px;
  height: 42px;
  background-color: #f03d37;
  box-shadow: 0 2px 10px -2px #f03d37;
  opacity: 1;
}
.table {
  align: center;
}
.paytable >>> .el-table tbody tr:hover > td {
  background-color: #ffffff !important;
}
</style>