<template>
  <view class="box">
    <view class="code">
      <view class="title">
        再来一瓶兑换券
      </view>
      <image :src="imageData" alt="" srcset="" class="codeSty" widthFix />
    </view>
    <view class="info">
      <view v-for="(field, key) in fields" :key="key" class="content-item">
        <view class="field-title">{{ field.title }}</view>
        <view class="field-info">
          <template v-if="field.name == 'indate'">
            <view>{{ itemOBJ["endTime"] }}</view>
          </template>
          <template v-else>
            {{ itemOBJ[field.name] }}
          </template>
        </view>
      </view>
    </view>
  </view>
</template>

<script lang="ts">
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { gift } from "../../../api";
import "./index.scss";
import { mapState } from "vuex";
import { getBaseUrl } from "../../../utils/common";

const { CREATE_QRCODE, CHECK_QRCODE } = gift; // 资源签收列表
export default {
  name: "resourse_index",
  components: {},
  data() {
    return {
      itemOBJ: {},
      imageData: "",
      fields: [
        { title: "核销产品", name: "materialName" },
        { title: "核销数量", name: "amount" },
        { title: "有效期至", name: "indate" },
      ],
      auditState: "",
      timerId: "",
    };
  },
  computed: mapState({
    form: (state) => state.form,
  }),
  // 首先从路由参数中获取到current参数，如果存在则赋值给current变量。接下来，调用getData方法加载资源列表数据，并更新tabList数组中对应标签页的标题。
  created() {},
  mounted() {},
  onLoad(option) {
    const item = option;
    this.itemOBJ = item;
    this.getQrcode();
    this.startValidation();
  },
  beforeDestroy() {
    clearInterval(this.timerId);
  },
  watch: {},
  methods: {
    // 获取二维码信息
    async getQrcode() {
      let parmas = {
        id: this.itemOBJ.id,
        // id: "431e7a382268c7887ea92620bd2bada5"
      };
      // 封装的 util request 请求没有处理流文件数据，respones 会被当成错误信息拦截
      // 所以这里使用Taro request 不做任何封装处理，能够拿到流数据
      const _result = await Taro.request({
        url: getBaseUrl(CREATE_QRCODE) + CREATE_QRCODE,
        method: "GET",
        data: parmas,
        header: {
          jwt: Taro.getStorageSync("userJwt"),
          userType: "consumer",
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded",
        },
        responseType: "arraybuffer",
      });
      // const _result = await request.get(CREATE_QRCODE, parmas);
      // console.log(_result, '._result');
      const base64Data = Taro.arrayBufferToBase64(_result.data);
      // 设置图片数据
      this.imageData = `data:image/png;base64,${base64Data}`;
    },
    //
    // 检查核销码状态
    async checkQRC() {
      // 每隔五秒钟调用CHECK_QRCODE接口,打印参数
      let res = await request.get(CHECK_QRCODE + `?id=${this.itemOBJ.id}`);
      if (res.auditState == "1") {
        clearInterval(this.timerId);
        Taro.hideLoading();
        Taro.showToast({
          title: "核销成功",
          icon: "success",
          mask: false,
          duration: 3000,
          success: this.goGift(),
        });
      }
    },
    // 定时检查
    startValidation() {
      // 首次调用接口进行校验
      this.checkQRC();

      // 每隔五秒调用一次接口进行校验,如果auditState等于1就结束定时器
      this.timerId = setInterval(this.checkQRC, 5000);
    },
    // 跳转gift页面
    goGift() {
      Taro.navigateBack();
    },
  },
};
</script>
