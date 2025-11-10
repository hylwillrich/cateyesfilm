<template>
  <div>
    <div class="subnav">
      <ul class="navbar" @click="changePage">
        <li>
          <router-link to="/films?showType=1" :class="showType == 1 ? 'active' : 'static'">正在热映</router-link>
        </li>
        <li>
          <router-link to="/films?showType=2" :class="showType == 2 ? 'active' : 'static'">即将上映</router-link>
        </li>
        <li>
          <router-link to="/films?showType=3" :class="showType == 3 ? 'active' : 'static'">经典影片</router-link>
        </li>
      </ul>
    </div>
    <div class="container">
      <div class="movies-channel">
        <div class="tags-panel">
          <ul class="tags-lines" @click="changeROUTE($event)">
            <li class="tags-line">
              <div class="tags-title">类型：</div>
              <ul class="tags" @click="getcatId">
                <li :class="catId == '全部' ? 'active' : 'static'">
                  <router-link to="/films?catId=全部">全部</router-link>
                </li>
                <li :class="catId == '爱情' ? 'active' : 'static'">
                  <router-link to="/films?catId=爱情">爱情</router-link>
                </li>
                <li :class="catId == '喜剧' ? 'active' : null">
                  <router-link to="/films?catId=喜剧">喜剧</router-link>
                </li>
                <li :class="catId == '动画' ? 'active' : null">
                  <router-link to="/films?catId=动画">动画</router-link>
                </li>
                <li :class="catId == '剧情' ? 'active' : null">
                  <router-link to="/films?catId=剧情">剧情</router-link>
                </li>
                <li :class="catId == '恐怖' ? 'active' : null">
                  <router-link to="/films?catId=恐怖">恐怖</router-link>
                </li>
                <li :class="catId == '惊悚' ? 'active' : null">
                  <router-link to="/films?catId=惊悚">惊悚</router-link>
                </li>
                <li :class="catId == '科幻' ? 'active' : null">
                  <router-link to="/films?catId=科幻">科幻</router-link>
                </li>
                <li :class="catId == '动作' ? 'active' : null">
                  <router-link to="/films?catId=动作">动作</router-link>
                </li>
                <li :class="catId == '悬疑' ? 'active' : null">
                  <router-link to="/films?catId=悬疑">悬疑</router-link>
                </li>
                <li :class="catId == '犯罪' ? 'active' : null">
                  <router-link to="/films?catId=犯罪">犯罪</router-link>
                </li>
                <li :class="catId == '冒险' ? 'active' : null">
                  <router-link to="/films?catId=冒险">冒险</router-link>
                </li>
                <li :class="catId == '战争' ? 'active' : null">
                  <router-link to="/films?catId=战争">战争</router-link>
                </li>
                <li :class="catId == '奇幻' ? 'active' : null">
                  <router-link to="/films?catId=奇幻">奇幻</router-link>
                </li>
                <li :class="catId == '运动' ? 'active' : null">
                  <router-link to="/films?catId=运动">运动</router-link>
                </li>
                <li :class="catId == '家庭' ? 'active' : null">
                  <router-link to="/films?catId=家庭">家庭</router-link>
                </li>
                <li :class="catId == '古装' ? 'active' : null">
                  <router-link to="/films?catId=古装">古装</router-link>
                </li>
                <li :class="catId == '武侠' ? 'active' : null">
                  <router-link to="/films?catId=武侠">武侠</router-link>
                </li>
                <li :class="catId == '西部' ? 'active' : null">
                  <router-link to="/films?catId=西部">西部</router-link>
                </li>
                <li :class="catId == '历史' ? 'active' : null">
                  <router-link to="/films?catId=历史">历史</router-link>
                </li>
                <li :class="catId == '传记' ? 'active' : null">
                  <router-link to="/films?catId=传记">传记</router-link>
                </li>
                <li :class="catId == '歌舞' ? 'active' : null">
                  <router-link to="/films?catId=歌舞">歌舞</router-link>
                </li>
                <li :class="catId == '黑色电影' ? 'active' : null">
                  <router-link to="/films?catId=黑色电影">黑色电影</router-link>
                </li>
                <li :class="catId == '短片' ? 'active' : null">
                  <router-link to="/films?catId=短片">短片</router-link>
                </li>
                <li :class="catId == '纪录片' ? 'active' : null">
                  <router-link to="/films?catId=纪录片">纪录片</router-link>
                </li>
                <li :class="catId == '戏曲' ? 'active' : null">
                  <router-link to="/films?catId=戏曲">戏曲</router-link>
                </li>
                <li :class="catId == '音乐' ? 'active' : null">
                  <router-link to="/films?catId=音乐">音乐</router-link>
                </li>
                <li :class="catId == '灾难' ? 'active' : null">
                  <router-link to="/films?catId=灾难">灾难</router-link>
                </li>
                <li :class="catId == '青春' ? 'active' : null">
                  <router-link to="/films?catId=青春">青春</router-link>
                </li>
                <li :class="catId == '儿童' ? 'active' : null">
                  <router-link to="/films?catId=儿童">儿童</router-link>
                </li>
                <li :class="catId == '其他' ? 'active' : null">
                  <router-link to="/films?catId=其他">其他</router-link>
                </li>
              </ul>
            </li>
            <li class="tags-line tags-line-border">
              <div class="tags-title">区域：</div>
              <ul class="tags" @click="getsourceId">
                <li :class="sourceId == '全部' ? 'active' : 'static'">
                  <router-link to="/films?sourceId=全部">全部</router-link>
                </li>
                <li :class="sourceId == '大陆' ? 'active' : 'static'">
                  <router-link to="/films?sourceId=大陆">大陆</router-link>
                </li>
                <li :class="sourceId == '美国' ? 'active' : 'static'">
                  <router-link to="/films?sourceId=美国">美国</router-link>
                </li>
                <li :class="sourceId == '韩国' ? 'active' : 'static'">
                  <router-link to="/films?sourceId=韩国">韩国</router-link>
                </li>
                <li :class="sourceId == '日本' ? 'active' : 'static'">
                  <router-link to="/films?sourceId=日本">日本</router-link>
                </li>
                <li :class="sourceId == '中国香港' ? 'active' : 'static'">
                  <router-link to="/films?sourceId=中国香港">中国香港</router-link>
                </li>
                <li :class="sourceId == '中国台湾' ? 'active' : 'static'">
                  <router-link to="/films?sourceId=中国台湾">中国台湾</router-link>
                </li>
                <li :class="sourceId == '泰国' ? 'active' : 'static'">
                  <router-link to="/films?sourceId=泰国">泰国</router-link>
                </li>
                <li :class="sourceId == '印度' ? 'active' : 'static'">
                  <router-link to="/films?sourceId=印度">印度</router-link>
                </li>
                <li :class="sourceId == '法国' ? 'active' : 'static'">
                  <router-link to="/films?sourceId=法国">法国</router-link>
                </li>
                <li :class="sourceId == '英国' ? 'active' : 'static'">
                  <router-link to="/films?sourceId=英国">英国</router-link>
                </li>
                <li :class="sourceId == '俄罗斯' ? 'active' : 'static'">
                  <router-link to="/films?sourceId=俄罗斯">俄罗斯</router-link>
                </li>
                <li :class="sourceId == '意大利' ? 'active' : 'static'">
                  <router-link to="/films?sourceId=意大利">意大利</router-link>
                </li>
                <li :class="sourceId == '西班牙' ? 'active' : 'static'">
                  <router-link to="/films?sourceId=西班牙">西班牙</router-link>
                </li>
                <li :class="sourceId == '德国' ? 'active' : 'static'">
                  <router-link to="/films?sourceId=德国">德国</router-link>
                </li>
                <li :class="sourceId == '波兰' ? 'active' : 'static'">
                  <router-link to="/films?sourceId=波兰">波兰</router-link>
                </li>
                <li :class="sourceId == '澳大利亚' ? 'active' : 'static'">
                  <router-link to="/films?sourceId=澳大利亚">澳大利亚</router-link>
                </li>
                <li :class="sourceId == '伊朗' ? 'active' : 'static'">
                  <router-link to="/films?sourceId=伊朗">伊朗</router-link>
                </li>
                <li :class="sourceId == '其他' ? 'active' : 'static'">
                  <router-link to="/films?sourceId=其他">其他</router-link>
                </li>
              </ul>
            </li>
            <li class="tags-line tags-line-border">
              <div class="tags-title">年代：</div>
              <ul class="tags" @click="getyearId">
                <li :class="yearId == '全部' ? 'active' : 'static'">
                  <router-link to="/films?yearId=全部">全部</router-link>
                </li>
                <li :class="yearId == '2022' ? 'active' : 'static'">
                  <router-link to="/films?yearId=2022">2022</router-link>
                </li>
                <li :class="yearId == '2021' ? 'active' : 'static'">
                  <router-link to="/films?yearId=2021">2021</router-link>
                </li>
                <li :class="yearId == '2020' ? 'active' : 'static'">
                  <router-link to="/films?yearId=2020">2020</router-link>
                </li>
                <li :class="yearId == '2019' ? 'active' : 'static'">
                  <router-link to="/films?yearId=2019">2019</router-link>
                </li>
                <li :class="yearId == '2018' ? 'active' : 'static'">
                  <router-link to="/films?yearId=2018">2018</router-link>
                </li>
                <li :class="yearId == '2017' ? 'active' : 'static'">
                  <router-link to="/films?yearId=2017">2017</router-link>
                </li>
                <li :class="yearId == '2016' ? 'active' : 'static'">
                  <router-link to="/films?yearId=2016">2016</router-link>
                </li>
                <li :class="yearId == '2015' ? 'active' : 'static'">
                  <router-link to="/films?yearId=2015">2015</router-link>
                </li>
                <li :class="yearId == '2014' ? 'active' : 'static'">
                  <router-link to="/films?yearId=2014">2014</router-link>
                </li>
                <li :class="yearId == '2013' ? 'active' : 'static'">
                  <router-link to="/films?yearId=2013">2013</router-link>
                </li>
                <li :class="yearId == '2012' ? 'active' : 'static'">
                  <router-link to="/films?yearId=2012">2012</router-link>
                </li>
                <li :class="yearId == '2011' ? 'active' : 'static'">
                  <router-link to="/films?yearId=2011">2011</router-link>
                </li>
                <li :class="yearId == '2000-2010' ? 'active' : 'static'">
                  <router-link to="/films?yearId=2000-2010">2000-2010</router-link>
                </li>
                <li :class="yearId == '90年代' ? 'active' : 'static'">
                  <router-link to="/films?yearId=90年代">90年代</router-link>
                </li>
                <li :class="yearId == '80年代' ? 'active' : 'static'">
                  <router-link to="/films?yearId=80年代">80年代</router-link>
                </li>
                <li :class="yearId == '70年代' ? 'active' : 'static'">
                  <router-link to="/films?yearId=70年代">70年代</router-link>
                </li>
                <li :class="yearId == '更早' ? 'active' : 'static'">
                  <router-link to="/films?yearId=更早">更早</router-link>
                </li>
              </ul>
            </li>
          </ul>
        </div>
        <div class="movies-panel">
          <div class="movies-sorter">
            <div class="cat-sorter">
              <ul>
                <li @click="changeSort($event, '按热门排序')">
                  <span class="sort-control-group">
                    <span :class="
                      sortclick == '按热门排序'
                        ? 'sort-control sort-radio'
                        : 'sort-control sort-radio-checked'
                    "></span>
                    <span class="sort-control-label">按热门排序</span>
                  </span>
                </li>
                <li @click="changeSort($event, '按时间排序')">
                  <span class="sort-control-group">
                    <span :class="
                      sortclick == '按时间排序'
                        ? 'sort-control sort-radio'
                        : 'sort-control sort-radio-checked'
                    "></span>
                    <span class="sort-control-label">按时间排序</span>
                  </span>
                </li>
                <li @click="changeSort($event, '按评价排序')" v-if="flag">
                  <span class="sort-control-group" @click="sort">
                    <span :class="
                      sortclick == '按评价排序'
                        ? 'sort-control sort-radio'
                        : 'sort-control sort-radio-checked'
                    "></span>
                    <span class="sort-control-label">按评价排序</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div class="movies-list">
            <div class="no-movies" v-if="theword">
              抱歉，没有找到相关结果，请尝试用其他条件筛选。
            </div>
            <!-- 做循环渲染v-if="moviearr."  -->
            <dl class="movie-list" v-for="item in moviearr" :key="item.movieID">
              <dd>
                <div class="movie-item film-channel" @click="entermovieinfo(item.movieID)">
                  <div class="movie-poster">
                    <img :src="item.moviePoster" alt="" />
                  </div>
                  <div class="channel-action channel-action-sale">
                    <a>购票</a>
                  </div>
                  <div class="movie-item-hover">
                    <img class="movie-hover-img" :src="item.moviePoster" alt="" />
                    <div class="movie-hover-info">
                      <div class="movie-hover-title">
                        <span class="name">{{ item.movieName }}</span>
                        <span class="score channel-detail-orange">
                          <i class="integer">{{ item.point }}</i>
                        </span>
                      </div>
                      <div class="movie-hover-title">
                        <span class="hover-tag">类型：</span>{{ item.movieType }}
                      </div>
                      <div class="movie-hover-title">
                        <span>主演：</span>{{ item.mainrole }}
                      </div>
                      <div class="movie-hover-title">
                        <span class="hover-tag">上映时间：</span>{{ item.comeUpTime }}
                      </div>
                    </div>
                  </div>
                </div>
                <div class="channel-detail movie-item-title">
                  <router-link to="">{{ item.movieName }}</router-link>
                </div>
                <div class="channel-detail channel-detail-orange">
                  <i class="integer">{{ item.point }}</i>
                </div>
              </dd>
            </dl>
          </div>
          <div class="movies-pager"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      flag: true,
      catId: "全部",
      sourceId: "全部",
      yearId: "全部",
      showType: "1",
      filmsArr: [],
      sortclick: "按热门排序",
      filmsArr2: [],
      theword: false,
    };
  },
  watch: {
    //监听
    // 监听传过来的页面请求，并发起ajax请求，拿到对应的数据
    // "$route.query.showType"() {
    //   console.log("请求的页面是", this.$route.query.showType);
    // },
  },
  mounted() {
    // 默认渲染
    this.getFilmsArr();
    // 获取路由id值，然后改变默认样式
    this.getcatId();
    if (this.catId == undefined) {
      this.catId = "全部";
    }
    this.getsourceId();
    if (this.sourceId == undefined) {
      this.sourceId = "全部";
    }
    this.getyearId();
    if (this.yearId == undefined) {
      this.yearId = "全部";
    }
    // [...this.filmsArr2] = this.moviearr
  },
  methods: {
    getFilmsArr() {
      if (this.showType != this.$route.query.showType) {
        this.catId = "全部";
        this.sourceId = "全部";
        this.yearId = "全部";
      }
      this.showType = this.$route.query.showType;
      if (this.showType == 2) {
        this.flag = false;
      } else {
        this.flag = true;
      }
      this.$http
        .post("/getFilms", {
          showType: this.showType,
        })
        .then((res) => {
          // console.log(res.data);
          this.filmsArr = [];
          res.data.forEach((element) => {
            this.filmsArr.push(element);
          });
        });
    },
    changePage() {
      this.getFilmsArr();
    },
    getcatId() {
      this.catId = this.$route.query.catId;
    },
    getsourceId() {
      this.sourceId = this.$route.query.sourceId;
    },
    getyearId() {
      this.yearId = this.$route.query.yearId;
    },
    changeROUTE(event) {
      let url = `/films?showType=${this.showType}`;
      if (this.catId && this.catId != "全部") {
        url += `${"&catId=" + this.catId}`;
      }
      if (this.sourceId && this.sourceId != "全部") {
        url += `${"&sourceId=" + this.sourceId}`;
      }
      if (this.yearId && this.yearId != "全部") {
        url += `${"&yearId=" + this.yearId}`;
      }
      this.$router.push(url);
      if (this.moviearr.length == 0) {
        this.theword = true;
      } else {
        this.theword = false;
      }
    },
    changeSort(event, one) {
      this.sortclick = one;
      // 可用事件传参，也可用event.target
      // 点击到节点渲染相应的movie
      if (one == "按热门排序") {
        // 默认排序
        this.moviearr.sort(function (a, b) {
          return a.movieID - b.movieID;
        });
      } else if (one == "按时间排序") {
        this.moviearr.sort(function (a, b) {
          let aa = a.comeUpTime.split("-").join("");
          let bb = b.comeUpTime.split("-").join("");
          return bb - aa;
        });
      } else if (one == "按评价排序") {
        this.moviearr.sort(function (a, b) {
          return b.point - a.point;
        });
      }
    },
    entermovieinfo(movieID) {
      this.$router.push(`movieinfo?movieID=${movieID}`);
    },
    sort() { },
  },
  computed: {
    moviearr: {
      get: function () {
        // 分情况 1，全部都是全部 2，某一/二项是全部 3，三项都不是全部
        if (
          this.catId == "全部" &&
          this.sourceId == "全部" &&
          this.yearId == "全部"
        ) {
          return this.filmsArr;
        } else if (
          this.catId == "全部" ||
          this.sourceId == "全部" ||
          this.yearId == "全部"
        ) {
          return this.filmsArr.filter((item) => {
            if (this.catId == "全部") {
              if (this.sourceId == "全部") {
                return item.comeUpTime.slice(0, 4).includes(this.yearId);
              } else if (this.yearId == "全部") {
                return item.country.includes(this.sourceId);
              }
              return (
                item.country.includes(this.sourceId) &&
                item.comeUpTime.slice(0, 4).includes(this.yearId)
              );
            } else if (this.sourceId == "全部") {
              if (this.yearId == "全部") {
                return item.movieType.includes(this.catId);
              }
              return (
                item.movieType.includes(this.catId) &&
                item.comeUpTime.slice(0, 4).includes(this.yearId)
              );
            } else {
              return (
                item.movieType.includes(this.catId) &&
                item.country.includes(this.sourceId)
              );
            }
          });
        } else {
          return this.filmsArr.filter((item) => {
            return (
              item.movieType.includes(this.catId) &&
              item.country.includes(this.sourceId) &&
              item.comeUpTime.slice(0, 4).includes(this.yearId)
            );
          });
        }
      },
      set: function (newvalue) {
        console.log("我是set方法");
      },
    },
    sortarr() {
      if (
        this.catId == "全部" &&
        this.sourceId == "全部" &&
        this.yearId == "全部"
      ) {
        return this.filmsArr;
      } else if (
        this.catId == "全部" ||
        this.sourceId == "全部" ||
        this.yearId == "全部"
      ) {
        return this.filmsArr.filter((item) => {
          if (this.catId == "全部") {
            if (this.sourceId == "全部") {
              return item.comeUpTime.slice(0, 4).includes(this.yearId);
            } else if (this.yearId == "全部") {
              return item.country.includes(this.sourceId);
            }
            return (
              item.country.includes(this.sourceId) &&
              item.comeUpTime.slice(0, 4).includes(this.yearId)
            );
          } else if (this.sourceId == "全部") {
            if (this.yearId == "全部") {
              return item.movieType.includes(this.catId);
            }
            return (
              item.movieType.includes(this.catId) &&
              item.comeUpTime.slice(0, 4).includes(this.yearId)
            );
          } else {
            return (
              item.movieType.includes(this.catId) &&
              item.country.includes(this.sourceId)
            );
          }
        });
      } else {
        return this.filmsArr.filter((item) => {
          return (
            item.movieType.includes(this.catId) &&
            item.country.includes(this.sourceId) &&
            item.comeUpTime.slice(0, 4).includes(this.yearId)
          );
        });
      }
    },
  },
};
</script>

<style lang="scss" scoped>
* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

div {
  display: block;
}

html {
  background-color: #f3f3f4;
}

ul {
  list-style: none;
}

::-webkit-scrollbar-thumb {
  border-radius: 999rem;
  background-color: #c5c5cb;
  border: 5px solid transparent;
  background-clip: content-box;
}

li {
  list-style: none;
}

a {
  text-decoration: none;
  outline: none;
  cursor: pointer;
}

i {
  font-style: italic;
}

.icon {
  width: 1em;
  height: 1em;
  vertical-align: -0.15em;
  fill: currentColor;
  color: #9696a1;
  overflow: hidden;
}

.subnav {
  background-color: #47464a;
  height: 60px;
  width: 100%;
  min-width: 1200px;
  text-align: center;

  .navbar {
    display: inline-block;
    overflow: hidden;

    li {
      display: inline-block;
      float: left;

      a {
        display: block;
        font-size: 16px;
        color: #999;
        height: 60px;
        line-height: 60px;
        padding: 0 40px;
      }

      .static:hover {
        color: #fff;
      }

      .active {
        color: #ef4238;
        position: relative;
        cursor: default;
      }

      .active::before {
        content: "";
        width: 2px;
        height: 0;
        display: inline-block;
        position: absolute;
        left: 50%;
        margin-left: -5px;
        top: 53px;
        border-bottom: 7px solid #fff;
        border-left: 8px solid transparent;
        border-right: 8px solid transparent;
        border-top: none;
      }

      //   .active {
      //     color: #ef4238;
      //   }
    }
  }
}

.container {
  width: 1200px;
  margin: 0 auto;

  .movies-channel {
    width: 1120px;
    margin: auto;

    .tags-panel {
      border: 1px solid #e5e5e5;
      padding: 0 20px;
      margin-top: 40px;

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
              border-radius: 14px;
              padding: 3px 10px;
              display: inline-block;
              margin-left: 12px;

              a {
                color: #333;
                font-size: 14px;
              }
            }

            .active {
              color: #fff;
              background: #f34d41;

              a {
                color: #fff;
              }
            }

            .static {
              color: #333;
              background: #fff;
            }
          }
        }

        .tags-line-border {
          border-top: 1px dotted #e5e5e5;
        }
      }
    }

    .movies-panel {
      margin-top: 40px;

      .movies-sorter {
        overflow: hidden;

        .cat-sorter {
          float: left;
          padding-left: 2px;

          li {
            display: inline-block;
            height: 16px;
            line-height: 18px;
            margin-right: 30px;

            .sort-control-group {
              line-height: 16px;
              cursor: pointer;

              .sort-radio-checked {
                display: inline-block;
                width: 16px;
                height: 16px;
                background: url(@/assets/img-ls/bai.png);
                background-size: 100%;
              }

              .sort-radio {
                display: inline-block;
                width: 16px;
                height: 16px;
                background: url(@/assets/img-ls/red.png);
              }
            }

            .sort-control-label {
              font-size: 14px;
              vertical-align: top;
            }
          }
        }
      }

      .movies-list {
        width: 1260px;
        margin-top: 20px;
        display: flex;
        flex-wrap: wrap;

        // justify-content:space-around;
        .movie-list {
          margin: -23px 0 20px -25px;
          margin-right: 24px;

          dd {
            margin: 30px 0 0 30px;
            display: inline-block;
            vertical-align: top;
            position: relative;

            .movie-item {
              position: relative;
              border: 1px solid #efefef;
              margin: -1px;

              .movie-poster {
                background-color: #fcfcfc;
                width: 160px;
                height: 220px;
                overflow: hidden;
                position: relative;

                img {
                  width: 100%;
                  position: absolute;
                  top: 0;
                  left: 0;
                }
              }

              // 购票
              .channel-action-sale {
                background-color: #f34d41;
              }

              .channel-action {
                position: absolute;
                right: 5px;
                bottom: 5px;
                padding: 0 3px;
                height: 18px;
                line-height: 18px;
                border-radius: 1px;

                a {
                  color: #fff;
                  font-size: 12px;
                  vertical-align: top;
                }
              }

              .movie-item-hover {
                display: none;
                position: absolute;
                width: 218px;
                height: 300px;
                z-index: 10;
                top: -40px;
                left: -29px;
                overflow: hidden;
                background: #fff;
                -moz-box-shadow: 0 0 16px #fff, 0 0 6px rgba(0, 0, 0, 0.2);
                -webkit-box-shadow: 0 0 16px #fff, 0 0 6px rgb(0 0 0 / 20%);
                box-shadow: 0 0 16px #fff, 0 0 6px rgb(0 0 0 / 20%);

                .movie-hover-img {
                  width: 218px;
                  height: 300px;
                  vertical-align: middle;
                  position: absolute;
                  z-index: 10;
                }

                .movie-hover-info {
                  padding: 16px;
                  height: 150px;
                  box-sizing: border-box;
                  position: absolute;
                  z-index: 11;
                  top: 150px;
                  background: #fff;
                  width: 218px;

                  .movie-hover-title {
                    font-size: 16px;
                    line-height: 16px;
                    color: #999;
                    margin-top: 12px;
                    width: 100%;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;

                    .name {
                      float: left;
                      width: 140px;
                      overflow: hidden;
                      text-overflow: ellipsis;
                      white-space: nowrap;
                    }

                    .score {
                      float: right;
                      margin-right: 5px;
                    }

                    .channel-detail-orange {
                      color: #ffb400;

                      .integer {
                        font-size: 24px;
                      }
                    }
                  }

                  .movie-hover-title:first-child {
                    margin-top: 6px;
                    font-size: 20px;
                    color: #333;
                    line-height: 20px;
                  }
                }
              }
            }
          }

          .movie-item:hover .movie-item-hover {
            box-shadow: 0 0 8px #fff, 0 5px 13px rgb(0 0 0 / 7%);
            cursor: pointer;
            display: block;
          }

          .channel-detail {
            width: 160px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            text-align: center;
            font-size: 16px;
            color: #333;
            margin-top: 10px;

            a {
              color: #333;
            }
          }

          .channel-detail-orange {
            color: #ffb400;

            .integer {
              font-size: 24px;
            }
          }
        }

        .no-movies {
          margin-top: 40px;
          font-size: 16px;
          color: #333;
        }
      }
    }
  }
}
</style>