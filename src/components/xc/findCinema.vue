<template>
  <div class="cinemad">
    <moviebanner v-if="ismovieID==0"></moviebanner>
    <div class="top" v-if="isshowd == 0">
      <div class="tags-panel">
        <ul class="tags-lines">
          <li class="tags-line tags-line-border" v-if="ismovieID==0">
            <div class="tags-title">日期：</div>
            <ul class="tags">
              <li
                v-for="(item, index) in rid"
                :key="item.Date"
                :class="{ active: Riqi == index }"
                @click="getriqid(index)"
              >
                <router-link :to="`${urld}`">
                  {{ item.riqi }}
                </router-link>
              </li>
            </ul>
          </li>
          <li class="tags-line">
            <div class="tags-title">影院：</div>
            <ul class="tags">
              <li
                v-for="item in yingyuanType"
                :key="item.index"
                :class="{ active: CyingyuanOne == item.word }"
                @click="getyingyuan(item.word, item.index)"
              >
                <router-link :to="`${urld}`">
                  {{ item.word }}
                </router-link>
              </li>
            </ul>
          </li>
          <li class="tags-line tags-line-border">
            <div class="tags-title">行政区：</div>
            <!-- @click="getdistrictId" -->
            <ul class="tags">
              <li
                v-for="item in district"
                :key="item.index"
                :class="{ active: CdistOne == item.word }"
                @click="getdistrict(item.word, item.index)"
              >
                <router-link :to="`${urld}`">
                  {{ item.word }}
                </router-link>
              </li>
            </ul>
          </li>
          <li class="tags-line tags-line-border">
            <div class="tags-title">影厅类型：</div>
            <ul class="tags">
              <li
                v-for="item in Cinematype"
                :key="item.index"
                :class="{ active: CtypeOne == item.word }"
                @click="getCinematype(item.word, item.index)"
              >
                <router-link :to="`${urld}`">
                  {{ item.word }}
                </router-link>
              </li>
            </ul>
          </li>
          <li class="tags-line tags-line-border">
            <div class="tags-title">影院服务：</div>
            <ul class="tags">
              <li
                v-for="item in CinemaInfo"
                :key="item.index"
                :class="{ active: CinfoOne == item.word }"
                @click="getCinemaInfo(item.word, item.index)"
              >
                <router-link :to="`${urld}`">
                  {{ item.word }}
                </router-link>
              </li>
            </ul>
          </li>
        </ul>
      </div>
      <div class="cinemalist">
        <h2 class="cinemalist-header">
          <span>影院列表</span>
        </h2>
        <div
          class="cinema-cell"
          v-for="(item, index) in newCinmainfod"
          :key="item.cinemaID"
        >
          <!-- {{item.cinemaID}} -->
          <div class="cinema-info">
            <a href="" class="cinema-name">{{ item.cinemaName }}</a>
            <p class="cinema-address">地址：{{ item.cinemaAddress }}</p>
            <div class="cinema-tags">
              <div
                class="cinema-tags-item"
                v-for="(item, aaaa) in cinemainfod[index].category"
                :key="aaaa"
              >
                {{ item }}
                <!-- {{ cinemainfod[0].category }} -->
              </div>
            </div>
          </div>
          <div class="rightbuyd">
            <div class="price">
              <span class="red">￥</span>
              <span class="price-num red">
                <span class="stonefont">{{ item.min }}</span></span
              >
              <span>起</span>
            </div>
            <div class="buy-btn">
              <!--  -->
              <el-button type="danger" @click="getticketd(item.cinemaID)" round
                ><router-link
                  :to="
                    '/cinema/Studios?cinemaID=' +
                    item.cinemaID +
                    '&movieID=' +
                    mid
                  "
                  >选座购票</router-link
                ></el-button
              >
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="bottom">
      <router-view></router-view>
    </div>
  </div>
</template>

<script>
import moviebanner from "@/components/yf/moviebanner.vue";

export default {
  created() {
    if (this.$route.path == "/cinema/Studios") {
      this.isshowd = 1;
    } else if (
      this.$route.path == "/cinema" ||
      this.$route.path == "/cinema/"
    ) {
      this.isshowd = 0;
    }
    // 监听事件，获得杨帆传参的数据（电影名ID）
    // 发起axios请求：
    // xc-1.有值就传入该值，并显示电影详情和日期
    // sessionStorage.setItem("movieID", 1);
    let mi = this.$route.query.movieID;
  console.log(this.$route);
    if(this.$route.path=="/cinema/Studios"){
          this.ismovieID = 1;
      mi = -1;
    }else{
if (mi) {
      this.ismovieID = 0;
    } else {
      // xc-2.否则就传入-1表示是直接从影院进入
      // xc-3在components的xc的findCinema.vue里面
      this.ismovieID = 1;
      mi = -1;
    }
    }
    
    // 杨帆传参电影ID
    // 在这里就可以拿到有“电影名ID的影院”了
    this.$http
      .post("/movielistd", {
        movieID: mi, //mi
      })
      .then((res) => {
        console.log(res);
        this.cinemainfod = res.data;
        this.cinemainfod.forEach((item) => {
          item.category = item.category.split("，");
        });
      }),
      this.$http
        .post("/listForDatad", {
          // 有电影名ID的值，并获取它，并发起axios请求拿到
          movieID: mi,
        })
        .then((res) => {
          // xc-4.获取值，完成后对返回值中的数组（‘当天有哪些影院会播放该片’）进行
          // 去重，并通过子传父，传递给父组件进行过滤
          res.data.forEach((item) => {
            item.Date = item.Date.substr(0, 10);
            item.someCinemaID = [...new Set(item.someCinemaID.split(","))];
            let bb = item.Date.split("-");
            item.riqi = `${bb[1]}月${bb[2]}日`;
          });
          // 0307改
          let dd;
          if (res.data.length <= 3) {
            dd = res.data.length;
          } else {
            dd = 3;
          }

          for (let i = 0; i < dd; i++) {
            // 0307改

            this.rid.unshift(res.data.pop());
          }
        });
    this.mid = mi;
  },
  // async mounted() {
  //   // xc-3.从父组件传递过来了值，表示我是从电影页面过来的
  //   if (this.ismovieID) {
  //   }
  // },
  data() {
    return {
      urld: "/cinema",
      rid: [],
      onone: "",
      mid: "",
      twoCinmainfod: [],
      abcCinmainfod: [],
      cinemainfod: [],
      xxcid: "",
      ismovieID: 0,
      isshowd: 0,
      Riqi: 0,
      // 影院服务
      CinfoOne: "全部",
      CinemaInfo: [
        {
          index: -1,
          word: "全部",
        },
        {
          index: 0,
          word: "可改签",
        },
        {
          index: 1,
          word: "可退票",
        },
      ],
      // 影厅类型
      CtypeOne: "全部",
      Cinematype: [
        {
          index: -1,
          word: "全部",
        },
        {
          index: 0,
          word: "IMAX厅",
        },
        {
          index: 1,
          word: "CGS中国巨幕厅",
        },
        {
          index: 2,
          word: "杜比全景声厅",
        },
        {
          index: 3,
          word: "Dolby Cinema厅",
        },
        {
          index: 4,
          word: "RealD厅",
        },
        {
          index: 5,
          word: "RealD 6FL厅",
        },
        {
          index: 6,
          word: "LUXE巨幕厅",
        },
        {
          index: 7,
          word: "4DX厅",
        },
        {
          index: 8,
          word: "DTS:X 临境音厅",
        },
        {
          index: 9,
          word: "儿童厅",
        },
        {
          index: 10,
          word: "4K厅",
        },
        {
          index: 11,
          word: "4D厅",
        },
        {
          index: 12,
          word: "60帧厅",
        },
        {
          index: 13,
          word: "120帧/4K厅",
        },
        {
          index: 14,
          word: "巨幕厅",
        },
        {
          index: 15,
          word: "CINITY厅",
        },
        {
          index: 16,
          word: "MX4D厅",
        },
      ],
      // 行政区
      CdistOne: "全部",
      district: [
        {
          index: 201,
          word: "全部",
        },
        {
          index: 202,
          word: "武侯区",
        },
        {
          index: 203,
          word: "双流区",
        },
        {
          index: 204,
          word: "郫都区",
        },
        {
          index: 205,
          word: "成华区",
        },
        {
          index: 206,
          word: "新都区",
        },
        {
          index: 207,
          word: "锦江区",
        },
        {
          index: 208,
          word: "金牛区",
        },
        {
          index: 209,
          word: "青羊区",
        },
        {
          index: 210,
          word: "龙泉驿区",
        },
        {
          index: 211,
          word: "温江区",
        },
        {
          index: 212,
          word: "都江堰市",
        },
        {
          index: 213,
          word: "金堂县",
        },
        {
          index: 214,
          word: "崇州市",
        },
        {
          index: 215,
          word: "青白江区",
        },
        {
          index: 216,
          word: "彭州市",
        },
        {
          index: 217,
          word: "新津区",
        },
        {
          index: 218,
          word: "邛崃市",
        },
      ],
      // 影院
      CyingyuanOne: "全部",
      yingyuanType: [
        {
          index: 101,
          word: "全部",
        },
        {
          index: 102,
          word: "太平洋电影城",
        },
        {
          index: 103,
          word: "万达影城",
        },
        {
          index: 104,
          word: "星美国际影城",
        },
        {
          index: 105,
          word: "CGV影城",
        },
        {
          index: 106,
          word: "横店影城",
        },
        {
          index: 107,
          word: "EVO艺威影院",
        },
        {
          index: 108,
          word: "橙天嘉禾影城",
        },
        {
          index: 109,
          word: "UME国际影城",
        },
        {
          index: 110,
          word: "保利万和国际影城",
        },
        {
          index: 111,
          word: "卢米埃影城",
        },
        {
          index: 112,
          word: "星光影城",
        },
        {
          index: 113,
          word: "金逸影城",
        },
        {
          index: 114,
          word: "幸福蓝海国际影城",
        },
        {
          index: 115,
          word: "大地影院",
        },
        {
          index: 116,
          word: "中影南方国际影城",
        },
        {
          index: 117,
          word: "苏宁影城",
        },
        {
          index: 118,
          word: "橙天国际影城",
        },
        {
          index: 119,
          word: "沃美影城",
        },
        {
          index: 120,
          word: "保利国际影城",
        },
        {
          index: 121,
          word: "博纳国际影城",
        },
        {
          index: 122,
          word: "星轶starx影城",
        },
        {
          index: 123,
          word: "恒大嘉凯影城",
        },
        {
          index: 124,
          word: "百老汇影城",
        },
        {
          index: 125,
          word: "SFC上影影城",
        },
        {
          index: 126,
          word: "百丽宫影城",
        },
        {
          index: 127,
          word: "中影星美国际影城",
        },
        {
          index: 128,
          word: "中影泰得影城",
        },
        {
          index: 129,
          word: "烽禾影城",
        },
        {
          index: 130,
          word: "完美世界影城",
        },
      ],
    };
  },
  components: {
    moviebanner,
  },
  watch: {
    "$route.path"() {
      if (this.$route.path == "/cinema" || this.$route.path == "/cinema/") {
        this.isshowd = 0;
      }
    },
  },
  methods: {
    getticketd(cinemaID) {
      this.isshowd = 1;
      this.ismovieID=1;
      
    },
    // 日期
    getriqid(cid) {
      this.Riqi = cid;
      // 点击事件
      this.xxcid = this.rid ? this.rid[cid] : "";
    },
    // 影院
    getyingyuan(item, index) {
      // this.urld+=`?`
      console.log(item);
      this.CyingyuanOne = item;
    },
    // 行政区
    getdistrict(item) {
      this.CdistOne = item;
    },
    // 影厅类型
    getCinematype(item) {
      this.CtypeOne = item;
    },
    // 影院服务
    getCinemaInfo(item) {
      this.CinfoOne = item;
    },
  },
  computed: {
    // 计算值
    newCinmainfod() {
      // 晒选2遍
      // 固定日期筛选
      console.log(this.cinemainfod);
      this.abcCinmainfod = this.cinemainfod.filter((item) => {
        //  改
        if (this.xxcid == "") {
          if (this.rid.length == 0) {
            this.xxcid = [];

          } else {
            this.xxcid = this.rid[0];
          }
        }
        if(this.xxcid.length==0){
          return item
        }else{
          for (let i = 0; i < this.xxcid.someCinemaID.length; i++) {
          // console.log(this.xxcid[0]);
          if (this.xxcid.someCinemaID[i] == item.cinemaID) {
            return item;
          }
        }
        }
        
      });
      // 改
      // 行政区筛选
      this.abcCinmainfod = this.abcCinmainfod.filter((item) => {
        if (this.CdistOne != "全部") {
          {
            if (item.cinemaAddress.includes(this.CdistOne)) {
              return item;
            }
          }
        } else {
          return item;
        }
      });
      // 影院服务
      this.abcCinmainfod = this.abcCinmainfod.filter((item) => {
        if (this.CinfoOne != "全部") {
          for (let i = 0; i < item.category.length; i++) {
            if (item.category[i].includes(this.CinfoOne.substring(1))) {
              return item;
            }
          }
        } else {
          return item;
        }
      });
      // 影厅
      this.abcCinmainfod = this.abcCinmainfod.filter((item) => {
        if (this.CtypeOne != "全部") {
          for (let i = 0; i < item.category.length; i++) {
            if (item.category[i].includes(this.CtypeOne)) {
              return item;
            }
          }
        } else {
          return item;
        }
      });
      // 影院
      this.abcCinmainfod = this.abcCinmainfod.filter((item) => {
        if (this.CyingyuanOne != "全部") {
          if (item.cinemaName.includes(this.CyingyuanOne)) {
            return item;
          }
        } else {
          return item;
        }
      });

      return this.abcCinmainfod;
    },
  },
};
</script>

<style lang="scss" scoped>
    html {
    overflow-y: scroll;
    }

    :root {
    overflow-y: auto;
    overflow-x: hidden;
    }

    :root body {
    position: absolute;
    }

    body {
    width: 1688px;
    overflow: hidden;
    }
a {
  color: black;
  text-decoration: none;
  outline: none;
  cursor: pointer;
}
.tags-panel {
  width: 1200px;
  border: 1px solid #e5e5e5;
  padding: 0 20px;
  margin: 40px auto;
  // margin: 40px 0;
  // margin-top: 40px;
  .tags-lines {
    margin: 0;
    padding: 0;
    list-style-type: none;
    .tags-line {
      padding: 10px 0 !important;
      .tags-title {
        height: 24px;
        line-height: 24px;
        float: left;
        color: #999;
        font-size: 14px;
      }
      .tags {
        margin-left: 40px !important;
        text-align: left;
        li {
          // background-color: black;
          border-radius: 14px;
          padding: 3px 10px;
          display: inline-block;
          margin-left: 12px;
        }
      }
    }
    .tags-line-border {
      border-top: 1px dotted #e5e5e5;
    }
  }
}
.cinemalist{
  width: 1200px;
  margin: 0 auto;
}
.cinemalist-header {
  font-size: 18px;
  color: #333;
  border-left: 4px solid #f03d37;
  padding-left: 6px;
  line-height: 18px;
  margin: 0;
}
.cinema-cell {
  display: flex;
  justify-content: space-between;
  padding: 20px 0;
  border-bottom: 1px dashed #e5e5e5;
}
.cinema-info {
  display: inline-block;
  max-width: 80%;
}
.cinema-name {
  display: inline-block;
  font-size: 16px;
  line-height: 18px;
  color: #333;
  margin-bottom: 10px;
}
.cinema-name:hover {
  color: #f03d37;
}
.cinema-address {
  font-size: 14px;
  line-height: 14px;
  color: #999;
}
.cinema-tags {
  margin-top: 10px;
  font-family: PingFangSC-Regular;
  font-size: 12px;
  color: #509fc9;
  line-height: 18px;
}
.cinema-tags-item {
  display: inline-block;
  border: 0.7px solid #509fc9;
  border-radius: 3px;
  padding: 0 2px;
  margin-right: 8px;
}
.rightbuyd {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.price {
  font-size: 12px;
  color: #999;
  line-height: 45px;
}

.red {
  color: #f03d37;
}
.price .price-num {
  font-size: 16px;
  font-weight: 700;
}
.buy-btn {
  float: right;
  width: 80px;
  height: 45px;
  line-height: 45px;
  margin-left: 36px;
  margin-right: 20px;
}
.active {
  background: #f34d41;
}
.active a {
  color: #fff;
}
</style>
