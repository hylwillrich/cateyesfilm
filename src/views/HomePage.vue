<template>
  <div class="homePage">
    <!-- 内容 -->
    <div class="both" style="width: 1200px; margin: auto">
      <!-- left -->
      <div style="width: 800px">
        <!-- 正在热映 -->
        <div>
          <div class="title">
            <h2>正在热映({{ this.ShowArr.length }}部)</h2>
            <span @click="all">全部></span>
          </div>
          <div class="column">
            <!-- 循环渲染 -->
            <div
              class="box"
              style="height: 260px; margin-bottom: 20px"
              v-for="item in ShowArr.slice(0, 8)"
              :key="item.movieID"
            >
              <div style="position: relative" @click="details(item.movieID)">
                <img :src="item.moviePoster" class="image" />
                <div class="backg"></div>
                <div class="both">
                  <div class="movieName">{{ item.movieName }}</div>
                  <div class="point">{{ item.point }}</div>
                </div>
              </div>
              <div
                type="text"
                class="buyTickets"
                @click="buyTickets(item.movieID)"
              >
                购票
              </div>
            </div>
          </div>
        </div>

        <!-- 即将上映 -->
        <div>
          <div class="title">
            <h2>即将上映({{ this.NotshowArr.length }}部)</h2>
            <span @click="all">全部></span>
          </div>
          <div class="column">
            <!-- 循环渲染 -->
            <div
              style="height: 320px; margin-bottom: 20px"
              v-for="item in NotshowArr.slice(0, 8)"
              :key="item.movieID"
            >
              <div class="box" style="height: 290px">
                <div style="position: relative" @click="details(item.movieID)">
                  <img :src="item.moviePoster" class="image" />
                  <div class="backg"></div>
                  <div class="movieName">{{ item.movieName }}</div>
                </div>
                <div type="text" class="look">{{ item.wannaWatch }}人想看</div>
                <div class="both">
                  <div class="beforehand" @click="contentRight">预告片</div>
                  <div class="beforehand" @click="buyTickets(item.movieID)">
                    预售
                  </div>
                </div>
              </div>
              <div class="releasetime">{{ item.comeUpTime }}上映</div>
            </div>
          </div>
        </div>
        <!-- 热播电影 -->
        <div>
          <div class="title">
            <h2>热播电影</h2>
            <span @click="love">爱情</span>
            <span @click="comedy">喜剧</span>
            <span @click="cartoon">动画</span>
            <span @click="horrible">恐怖</span>
            <span @click="all">全部></span>
          </div>
          <div class="column">
            <!-- 循环渲染 -->
            <div
              class="box"
              style="height: 220px; position: relative; margin-bottom: 20px"
              v-for="item in filmArr.slice(0, 8)"
              :key="item.movieID"
              @click="details(item.movieID)"
            >
              <img :src="item.moviePoster" class="image" />
              <div class="backg" style="bottom: 0px"></div>
              <div class="both">
                <div class="movieName">{{ item.movieName }}</div>
                <div class="point">{{ item.point }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- right -->
      <div style="width: 360px">
        <div>
          <div class="title">
            <h2>总计票房</h2>
          </div>
          <div>
            <!-- 1 -->

            <div class="boder">
              <!-- <div class="left boder" @click="details(item.movieID)">
                <img
                  :src="DayArr[0].moviePoster"
                  style="width: 120px; height: 80px"
                />
                <div>
                  <div class="movietitle">{{ DayArr[0].movieName }}</div>
                  <div class="sells">{{ DayArr[0].sells }}</div>
                </div>
              </div> -->
              <!-- 1以下 -->
              <div>
                <!-- 循环渲染 -->
                <div
                  class="both"
                  v-for="item in DayArr.slice(1, 10)"
                  :key="item.movieID"
                  @click="details(item.movieID)"
                >
                  <div class="filmname">{{ item.movieName }}</div>
                  <div class="sells">{{ item.sells }}</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div class="title">
              <h2>最受期待</h2>
            </div>
            <div>
              <!-- 1 -->
              <div class="left boder" @click="details(item.movieID)" v-if="WatchArr[0]">
                <img
                  :src="WatchArr[0].moviePoster"
                  style="width: 140px; height: 195px"
                />
                <div>
                  <div class="movietitle">{{ WatchArr[0].movieName }}</div>
                  <div class="sells">{{ WatchArr[0].wannaWatch }}想看</div>
                  <div class="sells">{{ WatchArr[0].comeUpTime }}上映时间</div>
                </div>
              </div>
              <div class="both" style="margin-top: 20px">
                <!-- 2 -->
                <div class="boder" @click="details(item.movieID)" v-if="WatchArr[1]">
                  <img
                    :src="WatchArr[1].moviePoster"
                    style="width: 170px; height: 120px"
                  />
                  <div>
                    <div class="movietitle">{{ WatchArr[1].movieName }}</div>
                    <div class="sells">{{ WatchArr[1].wannaWatch }}想看</div>
                  </div>
                </div>
                <!-- 3 -->
                <div class="boder" @click="details(item.movieID)" v-if="WatchArr[2]">
                  <img
                    :src="WatchArr[2].moviePoster"
                    style="width: 170px; height: 120px"
                  />
                  <div>
                    <div class="movietitle">{{ WatchArr[2].movieName }}</div>
                    <div class="sells">{{ WatchArr[2].wannaWatch }}想看</div>
                  </div>
                </div>
              </div>
              <!-- 3以下 -->
              <div>
                <!-- 循环渲染 v-for="item in arr" :key="item.movieID"-->
                <div
                  class="both"
                  v-for="item in WatchArr.slice(3, 10)"
                  :key="item.movieID"
                  @click="details(item.movieID)"
                >
                  <div class="filmname">{{ item.movieName }}</div>
                  <div class="sells">{{ item.wannaWatch }}</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div class="title">
              <h2>TOP100</h2>
            </div>
            <div>
              <!-- 1 -->
              <div class="left boder" @click="details(item.movieID)" v-if="TopArr[0]">
                <img
                  :src="TopArr[0].moviePoster"
                  style="width: 120px; height: 80px"
                />
                <div>
                  <div class="movietitle">{{ TopArr[0].movieName }}</div>
                  <div class="sells">{{ TopArr[0].point }}</div>
                </div>
              </div>
              <!-- 1以下 -->
              <div>
                <!-- 循环渲染 -->
                <div
                  class="both"
                  v-for="item in TopArr.slice(1, 10)"
                  :key="item.movieID"
                  @click="details(item.movieID)"
                >
                  <div class="filmname">{{ item.movieName }}</div>
                  <div class="sells">{{ item.point }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      ShowArr: [],
      NotshowArr: [],
      filmArr: [],
      WatchArr: [],
      DayArr: [{ sells: "" }],
      TopArr: [],
      moviePoster: "",
      movieID: "",
    };
  },
  mounted() {
    //热映
    this.$http.get("/Received").then(
      (response) => {
        for (let i = 0; i < response.data.length; i++) {
          this.ShowArr.push(response.data[i]);
        }
      },
      (response) => {
        console.log("error");
      }
    );
    //未上映
    this.$http.get("/NotShow").then(
      (response) => {
        for (let i = 0; i < response.data.length; i++) {
          this.NotshowArr.push(response.data[i]);
        }
      },
      (response) => {
        console.log("error");
      }
    );
    //热映电影
    this.$http.get("/ShowFilm").then(
      (response) => {
        for (let i = 0; i < response.data.length; i++) {
          this.filmArr.push(response.data[i]);
        }
      },
      (response) => {
        console.log("error");
      }
    );
    //今日票房
    this.$http.get("/DaySells").then((response) => {
      for (let i = 0; i < response.data.length; i++) {
        this.DayArr.push(response.data[i]);
      }
    });
    // 最受期待
    this.$http.get("/WannaWatch").then(
      (response) => {
        for (let i = 0; i < response.data.length; i++) {
          this.WatchArr.push(response.data[i]);
        }
      },
      (response) => {
        console.log("error");
      }
    );
    //TOP
    this.$http.get("/TopPoint").then((response) => {
      for (let i = 0; i < response.data.length; i++) {
        this.TopArr.push(response.data[i]);
      }
    });
  },
  methods: {
    love() {
      this.$router.push({
        path: "/films?showType=1",
        query: { catId: "爱情" },
      });
    },
    comedy() {
      this.$router.push({
        path: "/films?showType=1",
        query: { catId: "喜剧" },
      });
    },
    cartoon() {
      this.$router.push({
        path: "/films?showType=1",
        query: { catId: "动画" },
      });
    },
    horrible() {
      this.$router.push({
        path: "/films?showType=1",
        query: { catId: "恐怖" },
      });
    },
    details(el) {
      //详情
      this.$router.replace(`/movieinfo?movieID=${el}`);
    },
    buyTickets(el) {
      //购票
      this.$router.replace(`/cinema?movieID=${el}`);
    },
    all() {
      //全部
      this.$router.replace("/films?showType=1");
    },
    contentRight() {
      //预告片
      this.$router.replace("/Search");
    },
  },
};
</script>
<style scoped>
* {
  margin: 0;
  padding: 0;
}
.homePage {
  margin: auto;
  width: 100%;
}
.homeimg {
  margin: auto;
  width: 1350px;
}
/* 两端对齐 */
.both {
  display: flex;
  justify-content: space-between;
}
/* 左对齐 */
.left {
  display: flex;
  justify-content: flex-start;
}
.boder {
  border: 1px solid #fbfb;
}
.title {
  /* font-size: 14px; */
  color: #ef4238;
  display: flex;
  justify-content: space-between;
  margin-top: 50px;
  margin-bottom: 20px;
}
.movietitle {
  font-size: 18px;
  margin: 10px 0 0 10px;
}
span {
  color: rgba(10, 10, 10);
  font-size: 15px;
  margin-top: 10px;
  margin-right: 25px;
}
.look {
  color: #ffb400;
  padding-left: 10px;
  padding-top: 5px;
  background-color: #fbfbfb;
}
.point {
  font-size: 14px;
  padding-right: 10px;
  color: rgb(245, 141, 22);
  position: absolute;
  bottom: 10px;
  right: 0px;
}
/* left */
.box {
  width: 160px;
  border: 1px solid #fbfb;
}
.box:hover {
  cursor: pointer;
}
.column {
  column-count: 4;
  column-width: 160px;
}
.backg {
  height: 220px;
  width: 160px;
  position: absolute;
  bottom: 5px;
  background: url(../assets/海报背景.png) repeat-x bottom;
}
.buyTickets:hover {
  cursor: pointer;
  background-color: rgb(252, 36, 36);
}
.image {
  width: 100%;
  height: 220px;
}
.movieName {
  font-size: 16px;
  width: 115px;
  padding-left: 10px;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 22px;
  color: #fff;
  position: absolute;
  bottom: 10px;
  white-space: nowrap;
}
.buyTickets {
  text-align: center;
  padding: 10px 0px;
  font-size: 16px;
  position: relative;
  top: -5px;
}
.beforehand {
  color: #999;
  text-align: center;
  background-color: #fff;
  line-height: 40px;
  border: none;
  width: 80px;
  font-size: 14px;
}
.beforehand:hover {
  color: rgb(0, 174, 255);
}
.releasetime {
  color: #999;
  text-align: center;
  width: 160px;
  height: 40px;
}
/* right */
.sells {
  font-size: 14px;
  color: #ef4238;
  margin: 10px 0 0 10px;
}
.filmname {
  font-size: 16px;
  margin: 10px 0;
  padding-left: 10px;
}
</style>