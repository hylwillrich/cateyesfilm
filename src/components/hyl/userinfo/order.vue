<template>
  <div class="content">
    <div class="infocontent">
      <div class="Chead">我的订单</div>
      <div class="Cbody">
        <div class="informations">
          <ul>
            <li v-for="item in arr" :key="item.orderID">
              <div class="all">
                <div class="top">
                  <div class="date">{{ item.orderDate }}</div>
                  <div class="ordernum">猫眼订单号:{{ item.orderID }}</div>
                  <div class="delete">删除</div>
                </div>
                <div class="bottom">
                  <div class="inf">
                    <img :src="item.moviePoster" class="pic" />
                    <div class="infos">
                      <div class="title">《{{ item.movieName }}》</div>
                      <div class="cinema">{{ item.cinemaName }}</div>
                      <div class="location">{{ item.cinemaLocation }}</div>
                      <div class="seat">
                        <div v-for="(item2,index) in item.seat" :key="index">
                          <span>{{ item2.row }}排{{ item2.column }}座</span>
                        </div>
                      </div>
                      <div class="time">
                        {{ item.movieDate }} {{ item.movieTime }}
                      </div>
                    </div>
                  </div>
                  <div class="money">￥{{ item.Money }}</div>
                  <div class="status">{{ item.status }}</div>
                  <div class="payorder">
                    <button class="pay" @click="getpay">付款</button>
                    <a href="" class="checkorder">查看详情</a>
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
  data: function () {
    return {
      orderID: "",
      arr: [],
    };
  },
  methods: {
    getorder() {
      this.$http
        .get("/getorder")
        .then((res) => {
          console.log(res);
          let infos = res.data.data;
          this.arr = infos;
        })
        .catch((err) => {
          console.log(err);
        });
    },
    getpay(event, orderID) {
      console.log(event.target);
    },
    // deleteorder(event){
    //   event.target.display = 'none'
    // }
  },
  mounted() {
    this.getorder();
  },
};
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  list-style: none;
}
.content {
  width: 100%;
  height: 100%;
}
.content .infocontent {
  width: 100%;
  height: 80%;
}
.content .infocontent .Chead {
  width: 100%;
  height: 25px;
  border: none;
  border-bottom: 1px solid #e1e1e1;
  padding: 26px 0;
  text-align: left;
  margin-bottom: 40px;
}
.all {
  width: 90%;
  height: 190px;
  border: 1px solid #e1e1e1;
}
.all .top {
  width: 100%;
  height: 25%;
  display: flex;
  position: relative;
  background-color: #f7f7f7;
}
.all .top .date {
  height: 100%;
  width: 20%;
  line-height: 47.5px;
}
.all .top .ordernum {
  height: 100%;
  width: 30%;
  color: #999;
  line-height: 47.5px;
}
.all .top .delete {
  width: 10%;
  height: 100%;
  line-height: 47.5px;
  position: absolute;
  right: 0;
  cursor: pointer;
}
.all .bottom {
  width: 100%;
  height: 75%;
  display: flex;
}
.all .bottom .inf {
  height: 100%;
  width: 50%;

  display: flex;
}
.all .bottom .inf .pic {
  height: 100%;
  width: 30%;
}
.all .bottom .inf .infos {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  position: relative;
}
.all .bottom .inf .infos .title {
  width: 50%;
  height: 30%;
  text-align: left;
  line-height: 42.75px;
  font-weight: 700;
}
.all .bottom .inf .infos .cinema {
  width: 50%;
  height: 20%;
  font-size: 13px;
  text-align: left;
  line-height: 28.5px;
  color: #999;
}
.all .bottom .inf .infos .location {
  width: 50%;
  height: 20%;
  text-align: left;
  font-size: 13px;
  line-height: 28.5px;
  color: #999;
}
.all .bottom .inf .infos .seat {
  width: 50%;
  height: 20%;
  text-align: left;
  font-size: 13px;
  position: absolute;
  right: 0;
  top: 0;
  line-height: 28.5px;
  color: #999;
}
.all .bottom .inf .infos .time {
  width: 50%;
  height: 30%;
  text-align: left;
  line-height: 42.75px;
  color: #f03d37;
  font-size: 14px;
}
.all .bottom .money {
  height: 100%;
  width: 15%;
  padding-top: 40px;
}
.all .bottom .status {
  height: 100%;
  width: 15%;
  padding-top: 40px;
}
.all .bottom .payorder {
  height: 100%;
  width: 20%;

  padding: 0 30px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}
.all .bottom .payorder .pay {
  margin-top: 50px;
  width: 100%;
  height: 20%;
  background-color: tomato;
  outline: none;
  border: none;
  border-radius: 20px;
  color: white;
  cursor: pointer;
}
.all .bottom .payorder .checkorder {
  text-decoration: none;
  color: black;
  font-size: 14px;
  margin-top: 10px;
}
li {
  margin-bottom: 30px;
}
</style>