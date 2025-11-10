<template>
  <div>
    <div class="banner">
      <div class="wrapper">
        <div class="celeInfo-left">
          <div class="shadow">
            <img class="post" src="@/assets/xc/dyy.png" />
          </div>
        </div>
        <div class="celeInfo-right">
          <div class="movieinfoleftd">
            <div class="container">
              <h1 class="moviename">{{ data.cinemaName }}</h1>
              <ul>
                <li>{{ data.cinemaAddress }}</li>
                <li>{{ data.cinemaTel }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="crumbs-nav-container"><span>
      猫眼电影 > 电影 > {{data.cinemaName}}
      </span></div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      data: [],
    };
  },
  mounted() {
    console.log(this.$route.query.cinemaID);
    this.$http
      .post("/cinemainfod", {
        cinemaID: this.$route.query.cinemaID,
      })
      .then((res) => {
        this.data = res.data;
        // console.log(res);
        // this.movieinfo = res.data.post;
        // this.staff = res.data.results;
      });
  },
};
</script>

<style scoped>
.banner {
  /* width: 100vw; */
  height: 370px;
  /* background-image: url(); */
  /* background:'@/assets/xc/banner.png'; */
  background: #392f59 no-repeat 50%;
  margin-bottom: 90px;

  /* position: relative; */
}
.wrapper {
  height: 370px;
  width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
}
.celeInfo-left {
  margin-top: 70px;
}
.shadow {
  /* position: relative; */
  padding-bottom: 40px;
  margin: 0 30px;

  background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPAAAAAyAgMAAAAfG76+AAAADFBMVEUAAAAAAAAAAAAAAAA16TeWAAAABHRSTlMOAgoGQ0SIeAAAADpJREFUSMdjGAWjYBRgAasoAAwdFACKbB7VPEI076YAUGbzfwrAqOYRormcAjCANodSAEY1j2oexJoBlx1+yE7RXIIAAAAASUVORK5CYII=)
    no-repeat bottom;
  width: 300px;
  height: 300px;
  background-size: 300px 50px;
}
.post {
  border: 4px solid #fff;
  height: 292px;
  width: 292px;
}
.celeInfo-right {
  margin-top: 70px;
  width: 100%;
  display: flex;
  justify-content: left;
}

.container {
  color: #fff;
  font-size: 14px;
  margin-bottom: 50px;
}
.container .moviename {
  /* width: 900px; */
  font-size: 26px;
  line-height: 32px;
  font-weight: 700;
  margin-bottom: 20px;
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
  /* position: absolute; */
  /* left: 235px; */
}
.ellipsis {
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
}

.container ul {
  width: 250px;
  text-align: left;
  list-style: none;
}
.container ul li {
  margin-bottom: 10px;
}
.crumbs-nav-container{
  margin-bottom: 25px;
color: #333;
}
</style>