<!--
 * @Author: 程新智
 * @Date: 2021-09-14 17:43:25
 * @LastEditTime: 2021-12-04 15:03:29
 * @LastEditors: liyang
 * @Description: In User Settings Edit
 * @FilePath: /cps-h5/packages/mall/src/views/integralRecord/list/index.vue
-->
<template>
  <div class="integralRecordList">
    <!-- 一组 -->
    <div v-for="(vo, inx) in items" :key="inx" class="list">
      <!-- 商品数量 -->
      <view class="items" @tap="() => goPage(vo)">
        <div v-for="(v, i) in vo.detailVos" :key="i" class="item">
          <div class="item-img">
            <img :src="v.pictureForList" mode="aspectFit" />
          </div>
          <div class="item-content">
            {{ v.goodsName }}
          </div>
          <div class="item-info">
            <div>X{{ v.number }}</div>
            <div>{{ v.price }}积分</div>
          </div>
        </div>
      </view>
      <!-- 兑换详情 -->
      <div class="detail">
        <div class="detail-item">
          <div class="title">兑换状态</div>
          <div class="content">
            {{ statusArray[vo.status] }}
          </div>
        </div>
        <div class="detail-item">
          <div class="title">兑换积分</div>
          <div class="content">
            {{ vo.totalPrice }}
          </div>
        </div>
        <div class="detail-item">
          <div class="title">兑换数量</div>
          <div class="content">X{{ vo.count }}</div>
        </div>
        <div
          v-if="vo.status == 0 || vo.status == 1 || vo.status == 2"
          class="detail-item"
        >
          <div class="title">兑换时间</div>
          <div class="content">
            {{ vo.createTime || "-" }}
          </div>
        </div>
        <div v-if="vo.status == 1 || vo.status == 2" class="detail-item">
          <div class="title">发货时间</div>
          <div class="content">
            {{
              (vo.deliverVo && vo.deliverVo.deliverTime) || vo.createTime || "-"
            }}
          </div>
        </div>
        <div v-if="vo.status == 2" class="detail-item">
          <div class="title">完成时间</div>
          <div class="content">
            {{
              (vo.deliverVo && vo.deliverVo.completedTime) ||
              vo.createTime ||
              "-"
            }}
          </div>
        </div>
        <div class="detail-item">
          <div class="title">兑换单号</div>
          <div class="content">
            {{ vo.code }}
          </div>
        </div>
      </div>
      <!-- 确认收货 -->
      <div v-if="vo.status == 1" class="ok-btn">
        <button class="button" @tap="() => confirmFn(1, vo.id)">
          确认收货
        </button>
      </div>
      <!-- 已完成 -->
      <div
        v-if="
          typeof vo.type !== 'undefined' && vo.type === 1 && vo.status === 2
        "
        class="ok-btn"
      >
        <button class="button" @tap="() => confirmFn(2, vo.id)">
          查看券码信息
        </button>
      </div>
    </div>
    <AtModal :is-opened="isOpened">
      <AtModalHeader>标题</AtModalHeader>
      <AtModalContent>
        <div class="modal-content">请确认您是否收到了积分商品？</div>
      </AtModalContent>
      <AtModalAction>
        <Button @click="handleCancel"> 取消 </Button>
        <Button @click="handleConfirm"> 确定 </Button>
      </AtModalAction>
    </AtModal>
    <bm-modal
      :visible="clickOpen"
      :closable="false"
      :is-cancel-text="false"
      :mask-closable="true"
      :on-cancel="() => onModal('one', 0)"
      :on-ok="() => onModal('one', 1)"
      title="查看"
    >
      <view class="couponcode-box">
        <view
          v-for="(item, index) in couponcodes"
          :key="index"
          class="couponcode"
        >
          <view class="couponcode-box-item">
            <view class="left"> 券码名称 </view>
            <view class="right">
              {{ item.name || "-" }}
            </view>
          </view>
          <view class="couponcode-box-item">
            <view class="left"> 兑换码 </view>
            <view class="right">
              {{ item.password || "-" }}
            </view>
          </view>
        </view>
      </view>
    </bm-modal>
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { order } from "@/api";
import { integral } from "@/api";
import "./index.scss";
import {
  AtModal,
  AtModalHeader,
  AtModalContent,
  AtModalAction,
} from "taro-ui-vue";

export default {
  components: {
    AtModal,
    AtModalHeader,
    AtModalContent,
    AtModalAction,
  },
  props: {
    goodsData: Array,
  },
  data() {
    return {
      clickOpen: false, // 查看券码信息弹窗
      isOpened: false, //弹窗
      statusArray: ["待发货", "待收货", "已完成", "逾期未确认自动收货"],
      items: this.goodsData,
      id: "",
      couponcodes: [],
    };
  },
  watch: {
    goodsData(va) {
      const data = va.map((v) => {
        let count = 0;
        v.detailVos.map((val) => {
          count += val.number;
        });
        return {
          ...v,
          count,
        };
      });
      this.items = data;
    },
  },
  mounted() {
    // console.log(this.goodsData);
  },
  methods: {
    async getCouponcodes() {
      const res = await request.get(integral.GET_COUPONCODE, {
        orderId: this.id,
      });
      this.couponcodes = res && res !== true ? res : [];
    },
    handleCancel() {
      this.isOpened = false;
    },
    handleConfirm() {
      request.post(order.POST_RECEIPT + this.id);
      this.isOpened = false;
      Taro.navigateTo({
        url: `/views/integralRecord/index?status=2`,
      });
    },
    confirmFn(type, id) {
      this.id = id;
      if (type == 1) {
        this.isOpened = true;
      }
      if (type == 2) {
        this.getCouponcodes();
        this.clickOpen = true;
      }
    },
    onModal(type, state) {
      if (type === "one") {
        if (state) {
          this.clickOpen = false;
        } else {
          this.clickOpen = false;
        }
      }
    },
    goPage({ status, id, detailVos }) {
      const type = detailVos && detailVos[0]?.goodsType;
      // type 0-实物，1-虚拟，2-红包，3-费用
      if (type == 0) {
        Taro.navigateTo({
          url: `/views/deliveryinfo/index?id=${id}&status=${status}`,
        });
      }
    },
  },
};
</script>
