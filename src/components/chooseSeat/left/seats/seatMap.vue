<template>
  <div class="my_seats">
    <div class="row_id">
      <p>1</p>
      <p>2</p>
      <p>3</p>
      <p>4</p>
      <p>5</p>
      <p>6</p>
      <p>7</p>
      <p>8</p>
      <p>9</p>
      <p>10</p>
    </div>
    <div class="my_table">
      <el-table
        :data="tableData"
        :show-header="false"
        style="width: 500px"
        :header-cell-style="{ textAlign: 'center' }"
        :cell-style="{ textAlign: 'center', padding: '0px' }"
        @cell-click="cellClick"
        :cell-class-name="tableClassname"
        :row-style="{ height: '30px', width: '20px' }"
      >
        <el-table-column width="40">
          <template slot-scope="scope">
            <img
              v-if="scope.row.zwCol0 == 0"
              src="@/assets/img_seat/can.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol0 == 1"
              src="@/assets/img_seat/selected.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol0 == 2"
              src="@/assets/img_seat/sold.png"
              alt=""
            />
          </template>
        </el-table-column>
        <el-table-column width="40">
          <template slot-scope="scope">
            <img
              v-if="scope.row.zwCol1 == 0"
              src="@/assets/img_seat/can.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol1 == 1"
              src="@/assets/img_seat/selected.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol1 == 2"
              src="@/assets/img_seat/sold.png"
              alt=""
            />
          </template>
        </el-table-column>
        <el-table-column width="40">
          <template slot-scope="scope">
            <img
              v-if="scope.row.zwCol2 == 0"
              src="@/assets/img_seat/can.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol2 == 1"
              src="@/assets/img_seat/selected.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol2 == 2"
              src="@/assets/img_seat/sold.png"
              alt=""
            />
          </template>
        </el-table-column>
        <el-table-column width="40">
          <template slot-scope="scope">
            <img
              v-if="scope.row.zwCol3 == 0"
              src="@/assets/img_seat/can.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol3 == 1"
              src="@/assets/img_seat/selected.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol3 == 2"
              src="@/assets/img_seat/sold.png"
              alt=""
            />
          </template>
        </el-table-column>
        <el-table-column width="40">
          <template slot-scope="scope">
            <img
              v-if="scope.row.zwCol4 == 0"
              src="@/assets/img_seat/can.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol4 == 1"
              src="@/assets/img_seat/selected.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol4 == 2"
              src="@/assets/img_seat/sold.png"
              alt=""
            />
          </template>
        </el-table-column>
        <el-table-column width="40">
          <template slot-scope="scope">
            <img
              v-if="scope.row.zwCol5 == 0"
              src="@/assets/img_seat/can.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol5 == 1"
              src="@/assets/img_seat/selected.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol5 == 2"
              src="@/assets/img_seat/sold.png"
              alt=""
            />
          </template>
        </el-table-column>
        <el-table-column width="40">
          <template slot-scope="scope">
            <img
              v-if="scope.row.zwCol6 == 0"
              src="@/assets/img_seat/can.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol6 == 1"
              src="@/assets/img_seat/selected.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol6 == 2"
              src="@/assets/img_seat/sold.png"
              alt=""
            />
          </template>
        </el-table-column>
        <el-table-column width="40">
          <template slot-scope="scope">
            <img
              v-if="scope.row.zwCol7 == 0"
              src="@/assets/img_seat/can.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol7 == 1"
              src="@/assets/img_seat/selected.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol7 == 2"
              src="@/assets/img_seat/sold.png"
              alt=""
            />
          </template>
        </el-table-column>
        <el-table-column width="40">
          <template slot-scope="scope">
            <img
              v-if="scope.row.zwCol8 == 0"
              src="@/assets/img_seat/can.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol8 == 1"
              src="@/assets/img_seat/selected.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol8 == 2"
              src="@/assets/img_seat/sold.png"
              alt=""
            />
          </template>
        </el-table-column>
        <el-table-column width="40">
          <template slot-scope="scope">
            <img
              v-if="scope.row.zwCol9 == 0"
              src="@/assets/img_seat/can.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol9 == 1"
              src="@/assets/img_seat/selected.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol9 == 2"
              src="@/assets/img_seat/sold.png"
              alt=""
            />
          </template>
        </el-table-column>
        <el-table-column width="40">
          <template slot-scope="scope">
            <img
              v-if="scope.row.zwCol10 == 0"
              src="@/assets/img_seat/can.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol10 == 1"
              src="@/assets/img_seat/selected.png"
              alt=""
            />
            <img
              v-if="scope.row.zwCol10 == 2"
              src="@/assets/img_seat/sold.png"
              alt=""
            />
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
import canimg from "@/assets/img_seat/can.png";
import selectedimg from "@/assets/img_seat/selected.png";
import soldimg from "@/assets/img_seat/sold.png";

export default {
  data: function () {
    return {
      imgCan: canimg,
      selectedimg: selectedimg,
      soldimg: soldimg,
      tableData: [{}, {}, {}, {}, {}, {}, {}, {}, {}, {}],
      row: "",
      column: "",
      selectedArr: [],
      rowIndex: "",
    };
  },
  methods: {
    tableClassname({ row, column, rowIndex, columnIndex }) {
      //把每一行的索引放进row
      // console.log(row,rowIndex)
      row.index = rowIndex; //拿到的索引赋值给row的index,在这个表格中能拿到row的里面都会包含index
      column.index = columnIndex;
    },
    cellClick(row, column, cell, event) {
      // 获取点击表格的行列数
      this.row = row.index + 1;
      this.column = column.index + 1;
      //   console.log(row.index);
      //   console.log(column.index);

      //   向祖先传值
      // this.$emit("chooseseats", this.row, this.column);

      //   console.log(event);
      //   console.log(event.target);
      //   点击座位改变座位颜色
      if (event.target.src == this.imgCan) {
        event.target.src = this.selectedimg;
        this.$emit("chooseseats", this.row, this.column);
      } else if (event.target.src == this.soldimg) {
        event.target.src = this.soldimg;
      } else {
        event.target.src = this.imgCan;
        this.$emit("chooseseats", this.row, this.column);
      }
    },
  },

  mounted() {
    //初始化座位
    this.tableData.forEach((element) => {
      for (let i = 0; i < 12; i++) {
        element["zwCol" + i] = 0;
      }
    });
    console.log(this.tableData);

    this.$http
      .get("/seatsRed", {})
      .then((res) => {
        this.selectedArr = res.data.endArr;
        this.selectedArr.forEach((ele) => {
          this.tableData[ele.row]["zwCol" + ele.column] = 2;
        });

        this.tableData.splice(0, 0);

        console.log(this.tableData);
      })
      .catch(function (error) {
        console.log(error);
      });
    // this.cellStyle();
  },
};
</script>

<style scoped>
.my_seats {
  margin-left: 20px;
  display: flex;
}
.row_id {
  width: 20px;
  margin-top: 33px;
  white-space: normal;
  font-size: 16px;
  color: #999;
  line-height: 32px;
}

.my_table {
  margin-left: 125px;
  margin-top: 30px;
}
.my_table >>> .el-table__row > td {
  /* 去除表格线 */
  border: none;
}
.my_table >>> .el-table th.is-leaf {
  /* 去除上边框 */
  border: none;
}
.my_table >>> .el-table::before {
  /* 去除下边框 */
  height: 0;
}
.my_table >>> .el-table tbody tr:hover > td {
  background-color: #ffffff !important;
}
</style>