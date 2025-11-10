<template>
  <div>
    <div class="banner">
      <div class="bigbox">
        <div class="celeInfo-left">
          <div class="shadow">
            <img class="post" :src="InfoArr.moviePoster" alt="电影海报封面" />
          </div>
        </div>
        <div class="celeInfo-right">
          <div class="container">
            <h1 class="moviename">{{ InfoArr.movieName }}</h1>
            <!-- <div class="ename ellipsis">Too Cool To Kill</div> -->

            <ul>
              <li>{{ InfoArr.movieType }}</li>
              <li>{{ InfoArr.country }}/{{ InfoArr.movieTime }}分钟</li>
              <li>{{ InfoArr.comeUpTime }}中国大陆上映</li>
            </ul>
          </div>
          <div class="buyBtn" @click="changelike">
            <div class="action clearfix">
              <div class="wish" v-if="pagelike == 1">
                <img class="like" src="../../assets/yf/想看.png" alt="" />
                <span>想看</span>
              </div>
              <div class="wish" v-if="pagelike == 2">
                <img class="like" src="../../assets/yf/红心.png" alt="" />
                <span>已想看</span>
              </div>
              <div class="score">
                <img class="comment" src="../../assets/yf/收藏.png" alt="" />
                <span>评分</span>
              </div>
              <a class="btn-buy" @click="thbuy(movieID)">特惠购票</a>
            </div>
          </div>
          <div class="stats-container">
            <div class="movie-index">
              <p>猫眼口碑</p>
              <div class="index-left">
                <span class="stonefont">{{ InfoArr.point }}</span>
              </div>
            </div>
            <div class="movie-index">
              <p>累计票房</p>
              <div>
                <span class="sells">{{ InfoArr.sells }}</span>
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
      pagelike: 1,
      InfoArr: [],
      movieID: 1,
    };
  },

  methods: {
    changelike(event) {
      // console.log(event.target.innerText);
      switch (event.target.innerText) {
        case "想看":
          this.pagelike = 2;
          break;
        case "已想看":
          this.pagelike = 1;
          break;
      }
    },
    thbuy(movieID) {
      // this.$route.replace(`/cinema?movieID=${movieID}`);
      location.href = `/cinema?movieID=${movieID}`;
    },
  },
  mounted: function () {
    console.log(111);
    this.$http
      .post("/getPoster", {
        movieID: this.$route.query.movieID,
      })
      .then((res) => {
        this.InfoArr = res.data;
        console.log(this.InfoArr);
      });
  },
};
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
}
ul {
  margin: 0;
  padding: 0;
  list-style: none;
  line-height: 1;
}
.banner {
  width: 98vw;
  height: 400px;
  background: #392f59 no-repeat 50%;
}
.bigbox {
  width: 1200px;
  margin: 0 auto;
  height: 376px;
  position: relative;
}
.celeInfo-left {
  width: 300px;
  float: left;
  position: relative;
  top: 70px;
  overflow: hidden;
  z-index: 9;
}
.celeInfo-right {
  position: relative;
  margin-right: 30px;
  margin-left: 300px;
  /* margin-top: 70px; */
  width: 870px;
  height: 300px;
}
.celeInfo-right ::before {
  content: " ";
  display: table;
}
.shadow {
  position: relative;
  margin: 0 30px;
  width: 240px;
  height: 330px;
  padding-bottom: 40px;
  background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPAAAAAyAgMAAAAfG76+AAAADFBMVEUAAAAAAAAAAAAAAAA16TeWAAAABHRSTlMOAgoGQ0SIeAAAADpJREFUSMdjGAWjYBRgAasoAAwdFACKbB7VPEI076YAUGbzfwrAqOYRormcAjCANodSAEY1j2oexJoBlx1+yE7RXIIAAAAASUVORK5CYII=)
    no-repeat bottom;
}
.post {
  border: 4px solid #fff;
  width: 232px;
  height: 322px;
}
.container {
  position: absolute;
  color: #fff;
  font-size: 14px;
  z-index: 1;
  top: 90px;
}
.container .moviename {
  /* width: 900px; */
  margin-top: 0;
  font-size: 26px;
  line-height: 32px;
  font-weight: 700;
  margin-bottom: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  max-height: 64px;
}
.ename {
  display: block;
  width: 340px;
  font-size: 18px;
  line-height: 1.3;
  margin-top: 10px;
  margin-bottom: 14px;
  color: #fff;
  position: absolute;
  left: 235px;
}
.ellipsis {
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
}

.container ul {
  width: 250px;
  list-style: none;
  padding-left: 0;
  margin-bottom: 20px;
}
.container ul li {
  margin: 12px 0;
  line-height: 100%;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
}
.buyBtn {
  position: absolute;
  bottom: 20px;
  width: 300px;
  top: 270px;
}
.clearfix:before {
  content: " ";
  display: table;
}
.clearfix:after {
  clear: both;
}
.clearfix:after {
  content: " ";
  display: table;
}
.buyBtn .wish {
  cursor: pointer;
  float: left;
  display: block;
  width: 120px;
  height: 25px;
  background-color: #756189;
  margin-right: 10px;
  padding-top: 11px;
  font-size: 14px;
  line-height: 16px;
  color: #fff;
  border-radius: 2px;
  display: block;
  display: inline-block;
  vertical-align: middle;
  display: flex;
  justify-content: center;
}
.like {
  display: inline-block;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 2px;
  width: 20px;
  height: 20px;
}
.score {
  cursor: pointer;
  float: left;
  display: block;
  width: 120px;
  height: 25px;
  background-color: #756189;
  margin-right: 10px;
  padding-top: 11px;
  font-size: 14px;
  line-height: 16px;
  color: #fff;
  border-radius: 2px;
  display: block;
  display: flex;
  justify-content: center;
}
.comment {
  display: inline-block;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 2px;
  width: 20px;
  height: 20px;
}
.btn-buy {
  margin-top: 10px;
  width: 250px;
  height: 40px;
  font-size: 16px;
  line-height: 40px;
  text-align: center;
  border-radius: 2px;
  padding: 0;
  display: inline-block;
  color: #fff;
  background-color: #df2d2d;
  margin-right: 50px;
}

a {
  text-decoration: none;
}
.stats-container {
  position: absolute;
  top: 217px;
  left: 300px;
}
.stats-container :after {
  clear: both;
  content: " ";
  display: table;
}
.movie-index {
  margin-bottom: 16px;
  color: #fff;
}
p {
  font-size: 12px;
  margin-bottom: 8px;
}
.index-left .stonefont {
  font-family: stonefont;

  font-size: 30px;
  color: #ffc600;
  line-height: 30px;
}
.index-right {
  margin-left: 54px;
  font-size: 12px;

  width: 200px;
  height: 12px;
  position: relative;
}
.sells {
  font-size: 30px;
}
.movie-index {
  margin-bottom: 16px;
  color: #fff;
}
</style>