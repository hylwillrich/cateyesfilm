<template>
  <div class="related">
    <div class="related-tab-title">
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="预告片" name="first"></el-tab-pane>
        <el-tab-pane label="相关资讯" name="second"></el-tab-pane>
      </el-tabs>
    </div>
    <div class="tab-content-container">
      <div class="module">
        <div class="mod-title">
          <h2>预告片</h2>
        </div>
        <div class="mod-content">
          <ul>
            <li class="top-list">
              <div>
                <div class="top-info-thumb">
                  <a
                    href="http://imovie.pipi.cn/films/1433696/preview?videoId=484757"
                    target="_blank"
                    data-act="video-click"
                    data-val="{videoId:484757}"
                  >
                    <img
                      src="https://p0.meituan.net/moviemachine/195575be9d819d0878976912c3b0be1c328960.png@120w_68h_1e_1c"
                      alt=""
                    />
                    <i class="ranking top-info-icon orange-bg">1</i>
                    <i class="play-icon"></i>
                  </a>
                </div>
                <div class="top5-video-info">
                  <p class="one-line">
                    <a
                      href="http://imovie.pipi.cn/films/1433696/preview?videoId=484757"
                      target="_blank"
                      data-act="video-click"
                      data-val="{videoId:484757}"
                    >
                      《这个杀手不太冷静》《这个杀手不太冷静》“好梦成真”版预告真挚上线引人共情
                    </a>
                  </p>
                  <div class="video-view">
                    <span class="video-play-count">966.3万</span>
                  </div>
                </div>
              </div>
            </li>
            <li class="top-list">
              <div>
                <div class="top-info-thumb">
                  <a
                    href="http://imovie.pipi.cn/films/1433696/preview?videoId=484132"
                    target="_blank"
                    data-act="video-click"
                    data-val="{videoId:484132}"
                  >
                    <img
                      src="https://p0.pipi.cn/friday/ff2e8645ea6dcbee4a8e759d96f48b52.jpg?imageView2/1/w/120/h/68"
                      alt=""
                    />
                    <i class="ranking top-info-icon orange-bg">2</i>
                    <i class="play-icon"></i>
                  </a>
                </div>
                <div class="top5-video-info">
                  <p class="one-line">
                    <a
                      href="http://imovie.pipi.cn/films/1433696/preview?videoId=484132"
                      target="_blank"
                      data-act="video-click"
                      data-val="{videoId:484132}"
                    >
                      《这个杀手不太冷静》《这个杀手不太冷静》“口技达人”版短预告
                    </a>
                  </p>
                  <div class="video-view">
                    <span class="video-play-count">570.5万</span>
                  </div>
                </div>
              </div>
            </li>
            <li class="top-list">
              <div>
                <div class="top-info-thumb">
                  <a
                    href="http://imovie.pipi.cn/films/1433696/preview?videoId=483618"
                    target="_blank"
                    data-act="video-click"
                    data-val="{videoId:483618}"
                  >
                    <img
                      src="https://p0.pipi.cn/friday/c60e9df4890bec2188497a36f1813512.jpg?imageView2/1/w/120/h/68"
                      alt=""
                    />
                    <i class="ranking top-info-icon orange-bg">3</i>
                    <i class="play-icon"></i>
                  </a>
                </div>
                <div class="top5-video-info">
                  <p class="one-line">
                    <a
                      href="http://imovie.pipi.cn/films/1433696/preview?videoId=483618"
                      target="_blank"
                      data-act="video-click"
                      data-val="{videoId:483618}"
                    >
                      《这个杀手不太冷静》《这个杀手不太冷静》“演得很好”版预告
                    </a>
                  </p>
                  <div class="video-view">
                    <span class="video-play-count">366.2万</span>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>      
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      activeName: "first",
    };
  },
  methods: {
    handleClick(tab, event) {
      console.log(tab, event);
    },
  },
};
</script>

<style>
.related {
  width: 360px;
  /* margin-left: 900px; */
  float: right;
}
.related-tab-title {
  height: 30px;
  margin: 45px 0;
}

.module .mod-content {
  margin-top: 20px;
  color: #333;
}
.top-list {
  margin-bottom: 20px;
}
ul {
  list-style: none;
}
.top-info-thumb {
  position: relative;
  margin-right: 16px;
  display: inline-block;
}
a {
  color: #333;
}
.top-info-thumb img {
  width: 120px;
  height: 68px;
  vertical-align: bottom;
  border-style: none;
}
.top-info-thumb .top-info-icon {
  color: #fff;
  position: absolute;
  left: 0;
  bottom: 0;
}
.top-info-thumb .ranking {
  padding-left: 3px;
  width: 15px;
  height: 18px;
  font-size: 16px;
  display: inline-block;
  line-height: 20px;
}
.orange-bg {
  background-color: #f90;
}
.top-info-thumb .play-icon {
  position: absolute;
  right: 6px;
  bottom: 6px;
  width: 24px;
  height: 24px;
  background-size: 24px;
}
.top5-video-info {
  float: right;
  vertical-align: top;
  width: 224px;
}
.top5-video-info p {
  margin: 14px 0 10px;
}
.one-line {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
p {
  display: block;
  margin-block-start: 1em;
  margin-block-end: 1em;
  margin-inline-end: 0px;
  margin-inline-start: 0px;
}
.video-play-count {
  color: #999;
  font-size: 12px;
}
li {
  text-align: -webkit-match-parent;
}
.module{
    position: relative;
   
}
</style>