<template>
  <view>
    <at-modal :isOpened="this.$store.state.gift.isModal" :onClose="closeModal">
      <at-modal-header>{{
        titleState[this.$store.state.gift.modalType]
      }}</at-modal-header>
      <at-modal-content class="modal">
        <!-- 收获姓名电话 -->
        <view class="user-name item">
          <view class="title">联系人姓名</view>
          <input
            type="text"
            class="weui-input"
            v-model="receiveName"
            :disabled="disabledState"
            maxlength="10"
            @input="nameInput"
            placeholder="请输入收货人姓名"
          />
        </view>
        <view class="user-phone item">
          <view class="title">联系人电话</view>
          <input
            type="number"
            class="weui-input"
            v-model="receivePhone"
            :disabled="disabledState"
            maxlength="11"
            @input="numInput"
            placeholder="请输入收货人电话"
          />
        </view>
        <view class="picker-item item">
          <view class="title">选择地区</view>
          <view class="location" @tap="handleChooseLocation">
            <view class="address">
              {{ districtName || "点击选择" }}
            </view>
            <img
              v-if="modalType != 2"
              class="icon"
              :src="imagesBaseUrl + '/nav-icon.png'"
              alt=""
            />
          </view>
          <!-- <view class="section">
            <picker mode="region" @change="bindRegionChange" :value="region" :custom-item="customItem"
              :disabled="disabledState">
              <view class="picker">
                选择省/市/区：{{ region[0] }} - {{ region[1] }} - {{ region[2] }}
              </view>
            </picker>
          </view> -->
        </view>
        <view class="user-phone item">
          <view class="title">详细地址 </view>
          <!-- <input type="text" class="weui-input" :disabled="disabledState" v-model="daileAddress" @input="adrInput"
            placeholder="请输入收货详细地址" /> -->
          <textarea
            bindblur="bindTextAreaBlur"
            class="weui-input textarea"
            @input="adrInput"
            v-model="daileAddress"
            auto-height
            placeholder="请输入详细地址"
          />
        </view>
      </at-modal-content>
      <at-modal-action>
        <Button @click="closeModal">取消</Button>
        <Button @click="addAddress">确定</Button>
      </at-modal-action>
    </at-modal>
  </view>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import request from "@/utils/request";
import { mapState } from "vuex";
import { gift } from "../../../../../api";
import { log } from "console";
export default {
  name: "resourcesList",
  props: {},
  emits: ["getAddress"],
  components: {},
  watch: {},
  data() {
    return {
      data: [],
      url: gift.CHANGE_USER_ADDRESS,
      titleState: ["新建地址", "编辑地址", "查看地址"],
      // <!-- 下拉式选择省市区
      multiIndex: [0, 0, 0],
      date: "2016-09-01",
      time: "12:01",
      region: ["全部", "全部", "全部"],
      customItem: "全部",
      adddressObj: {},
      receiveName: "",
      receivePhone: "",
      disabledState: false,
      districtName: "",
      imagesBaseUrl: process.env.IMAGES_BASE_URL
    };
  },
  computed: {
    modalType() {
      return this.$store.state.gift.modalType
    },
    checkCouponObj() {},
  },
  mounted() {
    // 深拷贝this.$store.state.gift.addressInfo的数据，确保不会影响原数据
    if (
      this.$store.state.gift.modalType == 1 ||
      this.$store.state.gift.modalType == 2
    ) {
      const info = this.deepClone(this.$store.state.gift.addressInfo);
      this.adddressObj = info;
      // this.region[0] = info.provinceName;
      // this.region[1] = info.cityName;
      // this.region[2] = info.districtName;
      this.districtName = info.provinceName + info.cityName + info.districtName;
      this.receiveName = info.receiveName;
      this.receivePhone = info.receivePhone;
      this.daileAddress = info.daileAddress;
    }

    if (this.$store.state.gift.modalType == 2) {
      this.disabledState = true;
    }
  },
  methods: {
    // 关闭模态框
    closeModal() {
      // this.openState = false;
      this.$store.commit("closeModal");
    },
    // 输入姓名
    nameInput(e) {
      this.receiveName = e.detail.value;
      this.adddressObj.receiveName = this.receiveName;
    },
    numInput(e) {
      this.receivePhone = e.detail.value.replace(/\D/g, "");
      this.adddressObj.receivePhone = this.receivePhone;
    },
    adrInput(e) {
      (this.adddressObj.daileAddress = e.detail.value),
        (this.daileAddress = e.detail.value);
    },
    //地址选择器
    bindRegionChange: function (e) {
      this.region = e.detail.value;
      this.adddressObj.provinceCode = e.detail.code[0];
      this.adddressObj.cityCode = e.detail.code[1];
      this.adddressObj.districtCode = e.detail.code[2];
      this.adddressObj.provinceName = e.detail.value[0];
      this.adddressObj.cityName = e.detail.value[1];
      this.adddressObj.districtName = e.detail.value[2];
    },

    async addAddress() {
      if (
        this.$store.state.gift.modalType == 0 ||
        this.$store.state.gift.modalType == 1
      ) {
        // this.adddressObj.defaultAddrFlag = 0;
        // 校验电话号码是否是11位
        const { daileAddress, receiveName, receivePhone } = this.adddressObj;
        if (!daileAddress || !receiveName || !receivePhone) {
          Taro.hideLoading();
          Taro.showToast({
            title: "请填写完整的联系信息",
            icon: "none",
            duration: 3000,
          });
          return;
        }
        if (receivePhone.length != 11) {
          Taro.hideLoading();
          Taro.showToast({
            title: "请输入正确的电话号码",
            icon: "none",
            duration: 3000,
          });
          return;
        }
        let res = {};
        if (this.$store.state.gift.modalType == 0) {
          res = await request.post(this.url, this.adddressObj);
        } else {
          res = await request.patch(this.url, this.adddressObj);
        }

        this.$emit("getAddress");
      }
      this.$store.commit("closeModal");
    },

    deepClone(obj) {
      if (obj === null || typeof obj !== "object") {
        return obj;
      }
      const newObj = Array.isArray(obj) ? [] : {};
      for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
          // 递归调用深拷贝函数
          newObj[key] = this.deepClone(obj[key]);
        }
      }
      return newObj;
    },
    // 选择位置信息
    handleChooseLocation() {
      if (this.$store.state.gift.modalType == 2) {
        return
      }
      const _this = this
      Taro.chooseLocation({
        success: (res) => {
          const { address, latitude, longitude } = res;
          _this.districtName = address
          _this.adddressObj.districtName = address
          _this.adddressObj.latitude = latitude
          _this.adddressObj.longitude = longitude
          _this.adddressObj.provinceCode = ''
          _this.adddressObj.cityCode = ''
          _this.adddressObj.districtCode = ''
          _this.adddressObj.provinceName = ''
          _this.adddressObj.cityName = ''
        },
      });
    },
  },
};
</script>
