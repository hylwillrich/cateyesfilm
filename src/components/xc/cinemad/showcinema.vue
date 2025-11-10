<template>
  <div class="cinmad">
    <yingyuanhaibao v-if="ismovie == 0"></yingyuanhaibao>
    <div class="titled">
      <h2>{{ movieinfo.movieName }}</h2>
      <span class="numd">{{ movieinfo.point }}</span>
      <span class="fenshud">分</span>

      <div class="movie-desc">
        <div>
          <span class="key">时长 :</span>
          <span class="value">{{ movieinfo.movieTime }}分钟</span>
        </div>
        <div>
          <span class="key">类型 :</span>
          <span class="value">
            <!-- 
          href="/films?catId=2" target="_blank"
         -->
            <a class="text-link"> {{ movieinfo.movieType }} </a>
          </span>
        </div>
        <div>
          <span class="key">主演:</span>
          <span v-for="item in staff" :key="item.stuffID">
            {{ item.stuffName }}</span
          >
        </div>
      </div>

      <hr />
    </div>
    <div class="down">
      <!-- @click="chagemovied" -->
      <div class="buytimed">
        <span>观影时间：</span>
        <span :class="{ timed: true, chaged: chaged == 1 }" @click="chagemovied"
          >今天{{ time }}</span
        >
        <span :class="{ timed: true, chaged: chaged == 2 }" @click="chagemovied"
          >明天{{ tomorrow }}</span
        >
      </div>
    </div>
    <div class="table">
      <el-table
        :data="tableData"
        style="width: 100%; align: center"
        :header-row-class-name="tableRowClassNamed"
        :row-class-name="danyuanged"
        :cell-style="cellstyled"
        :header-cell-style="{ textAlign: 'center' }"
        @row-click="gg"
      >
        <el-table-column prop="Time" label="放映时间" width="180">
        </el-table-column>
        <el-table-column prop="languageType" label="语言版本" width="180">
        </el-table-column>
        <el-table-column prop="cinemaLocation" label="放映厅">
        </el-table-column>
        <el-table-column prop="price" label="售价"> </el-table-column>
        <el-table-column label="选座购票">
          <template slot-scope="scope">
            <router-link :to="`${urld}&uptime=${scope.row.Time}`">
              <el-button type="danger" round> 选座购票 </el-button>
            </router-link>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
import axios, { Axios } from "axios";
import yingyuanhaibao from "@/components/xc/cinemad/yingyuanhaibao.vue";
export default {
  data() {
    return {
      ismovie: 1,
      time: "",
      tomorrow: "",
      // 表格信息
      tableData: [],
      allData: [],
      // 点击切换
      chaged: 1,
      // 电影信息
      movieinfo: "",
      staff: "",
      isshowd: "",
      urld: `/chooseSeat?cinemaID=${this.$route.query.cinemaID}&movieID=${this.$route.query.movieID}`,
    };
  },
  components: {
    yingyuanhaibao,
  },
  methods: {
    gg(e) {
      let xxc = this;
      xxc = e;
      sessionStorage.setItem("listID", e.listID);
      // this.$route.query.listID=e.listID;
      // console.log(this.$route.query.listID);
    },

    chagemovied(el) {
      // 观影时间点击
      let timex = el.target.innerHTML.trim().substring(2);
      // '3月1号'
      if (timex == this.time) {
        this.chaged = 1;
      } else if (timex == this.tomorrow) {
        this.chaged = 2;
      }
      this.tableData = [];
      this.tableData = this.allData.filter((item) => {
        let bb = item.Date.substr(5, 5).split("-");
        // 取出alltable表里面日期
        // 返回与timex相同的ccc
        let ccc = `${bb[0] * 1}月${bb[1] * 1}号`;
        return timex == ccc;
      });
    },
    // 自定义组件
    tableRowClassNamed({ row, rowIndex }) {
      if (rowIndex == 0) {
        return "warning-rowd";
      }
    },
    danyuanged({ row, rowIndex }) {
      if (rowIndex % 2 == 0) {
        return "jishud";
      } else {
        return "oushud";
      }
    },
    cellstyled({ row, column, rowIndex, columnIndex }) {
      if (columnIndex == 0) {
        return "color: #333 !important;font-size: 16px !important;text-align: center !important;";
      } else if (columnIndex == 3) {
        return "font-size: 18px;color: #f03d37;font-weight: 700;text-align: center !important";
      } else {
        return "text-align: center !important;font-size: 12px;";
      }
    },
  },
  mounted: async function () {
    console.log(this.$route.query);
    if (this.$route.query.cinemaID) {
      console.log(11111);
      this.ismovie = 0;
    }
    this.isshowd = 1;
    // 获取电影信息
    await axios
      .post("/movieinfod", {
        movieID: this.$route.query.movieID,
      })
      .then((res) => {
        this.movieinfo = res.data.post;
        this.staff = res.data.results;
      });
    // 拿时间
    let data = new Date();
    this.time = `${data.getMonth() + 1}月${data.getDate()}号`;
    var nextDate = new Date(data.getTime() + 24 * 60 * 60 * 1000);
    this.tomorrow = `${nextDate.getMonth() + 1}月${nextDate.getDate()}号`;
    // 传参为电影院id和影片id
    await axios
      .post("/movietimelistd", {
        cinemaID: this.$route.query.cinemaID,
        movieID: this.$route.query.movieID,
      })
      .then((res) => {
        for (let i = 0; i < res.data.length; i++) {
          let b = res.data[i].Time;
          res.data[i].Time = b.substring(0, b.length - 3);

          res.data[i].price = "￥" + res.data[i].price;
          this.allData.push(res.data[i]); //查询出来的所有信息
        }
        this.tableData = this.allData.filter((item) => {
          let bb = item.Date.substr(5, 5).split("-");
          let ccc = `${bb[0] * 1}月${bb[1] * 1}号`;
          return this.time == ccc;
        });
      });
  },
};
</script>

<style>

.movie-desc div {
  display: inline-block;
  font-size: 14px;
  color: #151515;
  margin-bottom: 20px;
  margin-right: 40px;
}
.key {
  color: #999;
}
.value {
  font-size: 14px;
  color: #151515;
}
.titled h2 {
  display: inline-block;
  margin: 0 20px 20px 0;
  font-size: 26px;
  font-weight: 400;
  color: #333;
}
.numd {
  display: inline-block;
  font-size: 24px;
  color: #faaf00;
}
.fenshud {
  content: "\5206";
  font-size: 12px;
  color: #faaf00;
}
.table {
  width: 100%;
  font-weight: 600;
  color: black;
}
.warning-rowd th {
  color: #333 !important;
  font-size: 16px !important;
  background-color: #f7f7f7 !important;
}
.el-table__row {
  height: 82px;
}
.oushud td {
  background-color: rgb(249, 249, 249);
}

.el-table__body .jishud:hover > td {
  background-color: rgba(0, 0, 0, 0) !important;
}
.el-table__body .oushud:hover > td {
  background-color: rgb(249, 249, 249) !important;
}
.firstcolumd td {
  color: #333 !important;
  font-size: 16px !important;
  text-align: center !important;
}
.buytimed {
  width: 100%;
  padding: 30px 0;
  font-size: 14px;
  color: #999;
}
.timed {
  display: inline-block;
  background-color: transparent;
  border-radius: 100px;
  color: #333;
  padding: 2px 10px;
  margin-left: 12px;
  cursor: default;
}
.chaged {
  display: inline-block;
  border-radius: 100px;
  padding: 2px 10px;
  margin-left: 12px;
  cursor: default;
  color: #fff;
  background-color: #f03d37;
}
</style>
