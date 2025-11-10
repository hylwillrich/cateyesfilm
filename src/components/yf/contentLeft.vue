<template>
  <div class="main-content">
    <div class="nav-container">
      <a href="/">猫眼电影</a> > <a href="/films">电影</a> >
      <span>{{ InfoArr.movieName }}</span>
    </div>
    <div class="tab-title-container">
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="介绍" name="first"></el-tab-pane>
        <el-tab-pane label="演职人员" name="second"> </el-tab-pane>
        <el-tab-pane label="奖项" name="third" disabled></el-tab-pane>
        <el-tab-pane label="图集" name="fourth"></el-tab-pane>
      </el-tabs>
    </div>
    <div class="tab-content-container" v-if="pageIndex == 1">
      <div class="module">
        <div class="mod-title">
          <h2>剧情简介</h2>
        </div>
        <div class="mod-content">
          <span>
            {{ InfoArr.Introduction }}
          </span>
        </div>
      </div>
      <div class="module">
        <div class="mod-title">
          <h2>演职人员</h2>
          <a class="more" href="#celebrity">全部 ></a>
        </div>
        <div class="mod-content">
          <table
            border
            style="width: 100%"
            cellspacing="0"
            v-for="(item, stuffID) in actorArr"
            :key="stuffID"
          >
            <!-- <tr align="center">
              <th></th>
              <th>演员</th>
              <th>演员</th>
              <th>演员</th>
              <th>演员</th>
            </tr>
            <tr align="center">
              <td>邢文雄</td>
              <td>马丽</td>
              <td>魏翔</td>
              <td>陈明昊</td>
              <td>周大勇</td>
            </tr> -->
            <tr align="center" cellspacing="0">
              <td style="weight: 100px">{{ item.stuffName }}</td>
              <td style="weight: 100px">{{ item.stuffIdentity }}</td>
            </tr>
          </table>
        </div>
      </div>
      <div class="module">
        <div class="mod-title">
          <h2>图集</h2>
          <a class="more" href="#celebrity">全部 ></a>
        </div>
        <div class="mod-content">
          <div class="ablum">
            <div class="img1">
              <img :src="tt" alt="这个杀手不太冷剧照图集" />
            </div>
            <div class="img23">
              <div class="img2">
                <img :src="jj" alt="这个杀手不太冷剧照图集" />
              </div>
              <div class="img3">
                <img :src="tj3" alt="这个杀手不太冷剧照图集" />
              </div>
            </div>
            <div class="img45">
              <div class="img4">
                <img :src="tj4" alt="这个杀手不太冷剧照图集" />
              </div>
              <div class="img5">
                <img :src="tj5" alt="这个杀手不太冷剧照图集" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="module">
        <div class="mod-title">
          <h2>热门短评</h2>

          <el-row class="commit">
            <el-button type="danger" round @click="writeComment"
              >写短评</el-button
            >
          </el-row>
        </div>
        <div class="mod-content">
          <ul>
            <li
              class="comment-container"
              v-for="(item, commentID) in commentArr1"
              :key="commentID"
            >
              <div class="main">
                <div class="user">
                  <span class="name">{{ item.userName }}</span>
                </div>
                <div class="time">
                  <span title="2022-02-01 10:59:24">{{
                    item.commentTime
                  }}</span>
                </div>
                <div class="approve" @click="changeApprove($event, commentID)">
                  <div class="like">
                    <img
                      width="20px"
                      height="20px"
                      :src="likesArr.indexOf(item.commentID) != -1 ? ydz : dz"
                      alt=""
                      :key="commentID"
                    />
                    <span class="num">{{ item.likes }}</span>
                  </div>
                  <!-- <div class="like" v-if="approve ==2">
                    <img
                      width="20px"
                      height="20px"
                      :src="ydz"
                      alt=""
                    />
                    <span class="num">{{ item.likes }}</span>
                  </div> -->
                </div>
                <div class="comment-content">
                  {{ item.commentContent }}
                </div>
              </div>
            </li>
            <!-- <li class="comment-container">
              <div class="main">
                <div class="user">
                  <span class="name">小天使prprpr</span>
                </div>
                <div class="time">
                  <span title="2022-02-01 10:59:24">02-01</span>
                </div>
                <div class="approve">
                  <div class="like">
                    <img
                      width="20px"
                      height="20px"
                      src="../../assets/点赞.png"
                      alt=""
                    />
                    <span class="num">1894</span>
                  </div>
                </div>
                <div class="comment-content">
                  今年春节档的唯一一部纯喜剧的合家欢贺岁电影，喜剧元素满满。爆笑满场，马丽加魏翔，首次携手亮相大荧幕，果然不同凡响，不负期待。魏翔饰演的魏成功，成为这部电影的灵魂人物，在平凡的岗位，依然坚持，“成功，只比未成功多坚持了一次。”这是电影片尾的一句话，也恰好说明了魏翔一路以来的艰辛，坚持就胜利，成功近在咫尺。
                </div>
              </div>
            </li>
            <li class="comment-container">
              <div class="main">
                <div class="user">
                  <span class="name">春风亭十里</span>
                </div>
                <div class="time">
                  <span title="2022-02-01 10:59:24">4小时前</span>
                </div>
                <div class="approve">
                  <div class="like">
                    <img
                      width="20px"
                      height="20px"
                      src="../../assets/点赞.png"
                      alt=""
                    />
                    <span class="num">4</span>
                  </div>
                </div>
                <div class="comment-content">电影非常好看，点赞</div>
              </div>
            </li>
            <li class="comment-container">
              <div class="main">
                <div class="user">
                  <span class="name">别胡闹_i</span>
                </div>
                <div class="time">
                  <span title="2022-02-01 10:59:24">6小时前</span>
                </div>
                <div class="approve">
                  <div class="like">
                    <img
                      width="20px"
                      height="20px"
                      src="../../assets/点赞.png"
                      alt=""
                    />
                    <span class="num">1</span>
                  </div>
                </div>
                <div class="comment-content">
                  从开头笑到结尾 .. 结局也是很不错的。
                </div>
              </div>
            </li>
            <li class="comment-container">
              <div class="main">
                <div class="user">
                  <span class="name">rJR145155373</span>
                </div>
                <div class="time">
                  <span title="2022-02-01 10:59:24">1小时前</span>
                </div>
                <div class="approve">
                  <div class="like">
                    <img
                      width="20px"
                      height="20px"
                      src="../../assets/点赞.png"
                      alt=""
                    />
                    <span class="num">10842</span>
                  </div>
                </div>
                <div class="comment-content">承包了一年的笑点</div>
              </div>
            </li>
            <li class="comment-container">
              <div class="main">
                <div class="user">
                  <span class="name">Lonely</span>
                </div>
                <div class="time">
                  <span title="2022-02-01 10:59:24">02-07</span>
                </div>
                <div class="approve">
                  <div class="like">
                    <img
                      width="20px"
                      height="20px"
                      src="../../assets/点赞.png"
                      alt=""
                    />
                    <span class="num">679</span>
                  </div>
                </div>
                <div class="comment-content">
                  其实整部剧有点儿无聊，可以说是跑电影院来睡觉了，整部剧除了魏翔，毫无笑点，还没之前的你好，李焕英好笑，
                </div>
              </div>
            </li>
            <li class="comment-container">
              <div class="main">
                <div class="user">
                  <span class="name">hlP916985695 </span>
                </div>
                <div class="time">
                  <span title="2022-02-01 10:59:24">1小时前</span>
                </div>
                <div class="approve">
                  <div class="like">
                    <img
                      width="20px"
                      height="20px"
                      src="../../assets/点赞.png"
                      alt=""
                    />
                    <span class="num">2</span>
                  </div>
                </div>
                <div class="comment-content">不错，挺搞笑的也挺好看的</div>
              </div>
            </li>
            <li class="comment-container">
              <div class="main">
                <div class="user">
                  <span class="name">flC113360710</span>
                </div>
                <div class="time">
                  <span title="2022-02-01 10:59:24">9小时前</span>
                </div>
                <div class="approve">
                  <div class="like">
                    <img
                      width="20px"
                      height="20px"
                      src="../../assets/点赞.png"
                      alt=""
                    />
                    <span class="num">2</span>
                  </div>
                </div>
                <div class="comment-content">很不错，很好看</div>
              </div>
            </li> -->
          </ul>
        </div>
      </div>
    </div>
    <div
      class="tab-celebrity tab-content active"
      data-val="{tabtype:'celebrity'}"
      v-if="pageIndex == 2"
    >
      <div class="celebrity-container">
        <table
          border
          style="width: 100%"
          cellspacing="0"
          v-for="(item, stuffID) in actorArr"
          :key="stuffID"
        >
          <tr align="center" cellspacing="0">
            <td style="weight: 100px">{{ item.stuffName }}</td>
            <td style="weight: 100px">{{ item.stuffIdentity }}</td>
          </tr>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import tt from "../../assets/yf/图集1.jpg";
import jj from "../../assets/yf/图集2.jpg";
import tj3 from "../../assets/yf/图集3.jpg";
import tj4 from "../../assets/yf/图集4.jpg";
import tj5 from "../../assets/yf/图集5.jpg";
import dz from "../../assets/yf/点赞.png";
import ydz from "../../assets/yf/已点赞.png";

export default {
  data() {
    return {
      pageIndex: 1,
      activeName: "first",
      tt,
      jj,
      tj3,
      tj4,
      tj5,
      approve: 1,
      InfoArr: [],
      movieID: "",
      userID: "",
      actorArr: [],
      commentArr: [],
      time: "",
      dz: dz,
      ydz: ydz,
      flag: 1, //未点赞
      flag1: 1,
      plID: "",
      plID2: "",
      likesArr: [],
    };
  },
  computed: {
    commentArr1() {
      for (let i = 0; i < this.commentArr.length; i++) {
        console.log(i);
        if (this.flag == 2 && this.commentArr[i].commentID == this.plID) {
          console.log(i);

          this.commentArr[i].likes++;
        } else if (
          this.flag == 1 &&
          this.commentArr[i].commentID == this.plID
        ) {
          this.commentArr[i].likes--;
        }
      }
      return this.commentArr;
    },
  },
  mounted: function () {
    // this.movieID=this.$route.params.movieID
    this.movieID = this.$route.query.movieID;
    // 获取电影信息
    this.$http
      .post("/getPoster", {
        movieID: this.movieID,
      })
      .then((res) => {
        this.InfoArr = res.data;
        // console.log(this.InfoArr);
      });
    // 获取演员信息
    this.$http
      .post("/getstuffs", {
        movieID: this.movieID,
      })
      .then((res) => {
        this.actorArr = res.data;
        // console.log(res.data);
      });

    // 获取评论信息
    this.$http
      .post("/getcomment", {
        movieID: this.movieID,
      })
      .then((res) => {
        this.commentArr = res.data;
        //  console.log(res);
      });
    // this.changeApprove()

    this.$http
      .post("/getlikes", {
        // commentID:,
        userID: this.userID,
        movieID: this.movieID,
      })
      .then((res) => {
        this.likesArr = res.data.map((item) => {
          return item.commentID;
        });
        // this.flag1 = res.data.likes;
        // this.plID2 = res.data.commentID;
        // console.log(res.data.likes);
        // console.log(this.likesArr);
      })
      .catch((error) => {
        console.log(error);
      });

    this.$http
      .get("/permission")
      .then((res) => {
        if (res.data.code == 1) {
          //已登录
          console.log("已登录");
          this.userID = res.data.userID;
        } else {
          console.log("未登录");
        }
      })
      .catch((err) => {
        console.log(err);
      });
  },
  methods: {
    handleClick(tab, event) {
      // console.log(tab, event);
      switch (event.target.innerHTML) {
        case "介绍":
          this.pageIndex = 1;
          break;
        case "演职人员":
          this.pageIndex = 2;
          break;
      }
    },
    // 写评论
    writeComment() {
      if (!this.userID) {
        alert("请登录后再评论");
      } else {
        this.$prompt("请输入您的评论", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
        })
          .then(({ value }) => {
            this.$message({
              type: "success",
              message: "发布成功 ",
            });
            setTimeout(() => {
              location.href = `/movieinfo?movieID=${this.movieID}`;
            }, 1000);
            let date = new Date();
            let Nowtime = `${date.getFullYear()}-${(1 + date.getMonth())
              .toString()
              .padStart(2, 0)}-${date.getDate().toString().padStart(2, 0)} `;
            this.time = Nowtime;
            console.log(this.time);

            //  发起请求评论传给后端
            this.$http
              .post("/comment", {
                movieID: this.movieID,
                userID: this.userID,
                commentTime: this.time,
                commentContent: value,
              })
              .then((res) => {
                this.commentArr = res.data;
                console.log(res.data);
                console.log(res.data2);
              });
          })
          .catch(() => {
            this.$message({
              type: "info",
              message: "取消输入",
            });
          });
      }
    },
    changeApprove(event, commentID) {
      if (!this.userID) {
        alert("请先登录再点赞");
      } else {
        // console.log(commentID);
        console.log(event);
        console.log(event.target);
        console.log(event.target.src);
        this.plID = this.commentArr[commentID].commentID;
        console.log(this.commentArr[commentID].commentID);

        if (event.target.src == this.dz) {
          event.target.src = this.ydz;

          this.flag = 2;
        } else {
          event.target.src = this.dz;
          this.flag = 1;
        }
        // console.log(this.flag);
        this.$http
          .post("/addlikes", {
            // commentID:,
            commentID: this.commentArr[commentID].commentID,
            movieID: this.movieID,
            userID: this.userID,
            flag: this.flag,
          })
          .then((res) => {
            console.log(res);
            this.flag1 = res.data.likes;
            this.plID2 = res.data.commentID;
            console.log(res);
          })
          .catch((error) => {
            console.log(error);
          });
      }
    },
  },
};
</script>

<style scoped>
.main-content {
  width: 730px;
  float: left;
  position: absolute;
}
.nav-container {
  margin-bottom: 25px;
  color: #333;
  display: block;
  text-align: left;
}
.nav-container a {
  color: inherit;
  text-decoration: none;
}
.tab-title-container {
  font-size: 18px;
}
.tab-content-container {
  margin-top: 40px;
}
.module {
  position: relative;
  margin-bottom: 60px;
  text-align: left;
}
.module .mod-title h2 {
  display: inline-block;
  font-weight: 400;
  font-size: 18px;
  color: #333;
  line-height: 18px;
  /* margin-bottom: 20px; */
}
.module .mod-title h2:before {
  float: left;

  content: "";
  display: inline-block;
  width: 4px;
  height: 18px;
  margin-right: 6px;
  background-color: #ef4238;
}
.module .mod-content {
  margin-top: 20px;
  color: #333;
}
.module .mod-content span {
  font-size: 14px;
  line-height: 26px;
}
.module .mod-title .more {
  float: right;
  cursor: pointer;
  font-size: 14px;
  color: #999;
  padding-right: 14px;
}
.mod-content .ablum {
  width: 730px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.module .mod-title .commit {
  float: right;
  cursor: pointer;
}
.main {
  margin-left: 70px;
}
.user {
  margin-top: 2px;
}
.main .user .name {
  vertical-align: middle;
  font-size: 16px;
  color: #333;
}
.main .user .time {
  font-size: 16px;
  color: #999;
}
.like {
  float: right;

  cursor: pointer;
  margin-top: -25px;
  margin-right: 8px;
  vertical-align: middle;
  width: 16px;
  height: 16px;
  color: #999;
}
.comment-content {
  margin-top: 20px;
  padding-bottom: 30px;
  border-bottom: 1px solid #e5e5e5;
  color: #666;
  line-height: 26px;
  font-size: 14px;
}
/* .comment-container .approve{ */
/* position: absolute;
  top: 70px;
  right: 0;
} */
.tab-container .tab-content-container .tab-content.active {
  display: block;
}
/* .tab-container .tab-content-container .tab-content{
    display: none;
} */
.tab-celebrity .celebrity-container {
  margin-top: 40px;
}
</style>