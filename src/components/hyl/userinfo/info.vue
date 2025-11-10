<template>
  <div class="content">
    <div class="infocontent">
      <div class="Chead">基本信息</div>
      <div class="Cbody">
        <div class="icon">
          <!-- <img :src="iconUrl" alt="" />
          <div class="button">更换头像</div>
          <input type="file" name="icon" id="icon" @change="uploadicon" />
          <br /><br />
          <span>支持JPG,JPEG,PNG格式,且文件需小于1M</span> -->
          <el-upload
            class="avatar-uploader"
            action="http://localhost:7001/uploadicon"
            :show-file-list="false"
            :on-success="handleAvatarSuccess"
            :before-upload="beforeAvatarUpload"
          >
            <img v-if="imageUrl" :src="imageUrl" class="avatar" />
            <i v-else class="el-icon-plus avatar-uploader-icon"></i>
          </el-upload>

        </div>
        <div class="informations">
          <el-form ref="form" :model="form" label-width="80px">
            <el-form-item label="昵称">
              <el-input
                v-model="form.name"
                placeholder="2-15个字，支持中英文、数字"
              ></el-input>
            </el-form-item>
            <el-form-item label="性别">
              <el-radio-group v-model="form.sex">
                <el-radio label="男"></el-radio>
                <el-radio label="女"></el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="生日">
              <el-col :span="11">
                <el-date-picker
                  type="date"
                  placeholder="选择日期"
                  v-model="form.birth"
                  style="width: 100%"
                ></el-date-picker>
              </el-col>
            </el-form-item>
            <el-form-item label="生活状态">
              <el-radio-group v-model="form.lifestatus">
                <el-radio label="单身" name="one"></el-radio>
                <el-radio label="热恋中" name="one"></el-radio>
                <el-radio label="已婚" name="one"></el-radio>
                <el-radio label="为人父母" name="one"></el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="从事行业">
              <el-select v-model="form.major" placeholder="请选择行业">
                <el-option label="信息技术" value="xinxijishu"></el-option>
                <el-option label="金融保险" value="jinrongbaoxian"></el-option>
                <el-option label="商业服务" value="shangyefuwu"></el-option>
                <el-option label="建筑地产" value="jianzhudichan"></el-option>
                <el-option label="工程制造" value="gongchengzhizao"></el-option>
                <el-option label="交通运输" value="jiaotongyunshu"></el-option>
                <el-option label="文化传媒" value="wenhuachuanmei"></el-option>
                <el-option label="娱乐体育" value="yuletiyu"></el-option>
                <el-option label="公共事业" value="gonggongshiye"></el-option>
                <el-option label="学生" value="xuesheng"></el-option>
                <el-option label="其他" value="qita"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="兴趣">
              <el-checkbox-group v-model="form.hobby">
                <el-checkbox label="美食" name="hobby"></el-checkbox>
                <el-checkbox label="动漫" name="hobby"></el-checkbox>
                <el-checkbox label="摄影" name="hobby"></el-checkbox>
                <el-checkbox label="电影" name="hobby"></el-checkbox>
                <el-checkbox label="体育" name="hobby"></el-checkbox>
                <el-checkbox label="财经" name="hobby"></el-checkbox>
                <el-checkbox label="音乐" name="hobby"></el-checkbox>
                <el-checkbox label="游戏" name="hobby"></el-checkbox>
                <el-checkbox label="科技" name="hobby"></el-checkbox>
                <el-checkbox label="旅游" name="hobby"></el-checkbox>
                <el-checkbox label="文学" name="hobby"></el-checkbox>
                <el-checkbox label="公益" name="hobby"></el-checkbox>
                <el-checkbox label="汽车" name="hobby"></el-checkbox>
                <el-checkbox label="时尚" name="hobby"></el-checkbox>
                <el-checkbox label="宠物" name="hobby"></el-checkbox>
              </el-checkbox-group>
            </el-form-item>

            <el-form-item label="个性签名">
              <el-input
                type="textarea"
                v-model="form.sign"
                placeholder="20个字以内"
              ></el-input>
            </el-form-item>

            <el-form-item>
              <el-button type="submit" @click="onSubmit">保存</el-button>
            </el-form-item>
          </el-form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      form: {
        name: "",
        sex: "",
        birth: "",
        lifestatus: "",
        major: "",
        hobby: [],
        sign: "",
      },
      // iconUrl: defaulticon,
      imageUrl: "",
    };
  },
  methods: {
    onSubmit() {
      this.$http
        .post("/updateinfo", {
          username: this.form.name,
          sex: this.form.sex,
          birth: this.form.birth,
          lifestatus: this.form.lifestatus,
          major: this.form.major,
          hobby: this.form.hobby,
          sign: this.form.sign,
          icon: this.imageUrl,
        })
        .then((res) => {
          console.log(res);
          alert("保存成功");
          location.href = "/userinfo/info";
        })
        .catch((err) => {
          console.log(err);
        });
    },
    getinfo() {
      this.$http
        .get("/getinfo")
        .then((res) => {
          console.log(res);
          if (res.data.code == 1) {
            let inf = res.data.data;
            inf.hobbies = inf.hobbies.split(",");
            this.form.name = inf.username;
            this.form.sex = inf.sex;
            this.form.birth = inf.birth;
            this.form.lifestatus = inf.lifestatus;
            this.form.major = inf.major;
            this.form.hobby = inf.hobbies;
            this.form.sign = inf.sign;
            this.imageUrl = inf.icon;
          }
        })
        .catch((err) => {
          console.log(err);
        });
    },
    handleAvatarSuccess(res, file) {
      this.imageUrl = res.fileUrl;
      console.log(res);
    },
    beforeAvatarUpload(file) {
      const isJPG = file.type === "image/jpeg";
      const isLt2M = file.size / 1024 / 1024 < 2;

      if (!isJPG) {
        this.$message.error("上传头像图片只能是 JPG 格式!");
      }
      if (!isLt2M) {
        this.$message.error("上传头像图片大小不能超过 2MB!");
      }
      return isJPG && isLt2M;
    },
  },
  mounted() {
    this.getinfo();
  },
};
</script>

<style scoped>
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
.content .infocontent .Cbody {
  display: flex;
  width: 100%;
  height: 100%;
}
.Cbody .icon {
  width: 30%;
  height: 100%;
}
.Cbody .informations {
  width: 70%;
  height: 100%;
}
.Cbody .icon img {
  width: 180px;
  height: 180px;
}
.Cbody .icon .button {
  margin: 20px auto 0;
  width: 180px;
  height: 46px;
  line-height: 46px;
  color: #5b5b5b;
  background-color: #e6e6e6;
  border-radius: 10px;
  border: 1px;
  font-size: 18px;
  padding: 0;
  overflow: visible;
  z-index: 1;
}
.Cbody .icon span {
  z-index: 99;
  text-align: center;
  margin-top: 10px;
  color: #999;
  font-size: 14px;
  line-height: 30px;
}
.Cbody .icon input {
  cursor: pointer;
  opacity: 0;
  width: 180px;
  height: 46px;
  position: absolute;
  top: 36%;
  left: 26%;
}
</style>

<style>
.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}
.avatar-uploader .el-upload:hover {
  border-color: #409eff;
}
.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}
.avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>