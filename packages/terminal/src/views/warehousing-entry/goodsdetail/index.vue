<template>
    <bm-layout title="商品详情" :header="true">
        <scroll-view scroll-y style="height: calc(100vh - 88px)">
            <view class="list-item">
                <image class="item-image" :src="baseImageUrl + goodsInfo.imageUrl + '.id'" mode="scaleToFill">
                </image>
                <view class="item-content">
                    <view class="item-title">{{ goodsInfo.goodsName }}</view>
                    <view class="item-desc">编码：{{ goodsInfo.goodsCode }}</view>
                    <view class="item-desc">规格：{{ goodsInfo.spec }}</view>
                    <view class="item-price-total">
                        <view class="product-price"> ¥{{ (goodsInfo.price || (100 +
                            Math.random() * 500)).toFixed(2) }}</view>
                        <view class="product-info"> {{ `批次号：${batchNumList.length}个
                            数量：${totalNum}`
                        }}</view>
                    </view>
                </view>
            </view>
            <view class="divider-line"></view>
            <view class="detail-title">
                {{ isUnrecived ? '待入库明细信息' : "已入库明细信息" }}
            </view>
            <view class="divider-line"></view>
            <view class="batch-item" v-for="(item, index) in batchNumList" :key="index">
                <view class="batch-info">
                    批次号：{{ item.productBatch }}
                </view>
                <view class="batch-info">
                    数量：{{ item.currentReceiptQuantity }}
                </view>
            </view>
        </scroll-view>
    </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import request from "../../../utils/request";
import { getBaseUrl } from "util";

export default {
    name: "index",
    components: {},
    data() {
        return {
            receiptCode: '',
            goodsCode: '',
            goodsInfo: {},
            batchNumList: [],
            totalNum: 0,
            isUnrecived: false,// 是否是待入库
            baseImageUrl: getBaseUrl() + '/crm-venus/v1/venus/images/',
        };
    },
    onLoad(options) {
        if (options.unGoodsInfo) {
            this.isUnrecived = true
            const result = JSON.parse(options.unGoodsInfo);
            this.goodsInfo = { goodsCode: result.goodsCode, goodsName: result.goodsName, spec: result.spec, imageUrl: result.primaryPictureUrl, price: result.price }
            this.batchNumList = result.batchDetails.map(item => ({
                ...item,
                currentReceiptQuantity: item.remainingQuantity,
            }))
            this.totalNum = result.totalUnreceivedQuantity
            console.log(options.unGoodsInfo);
        } else {
            this.receiptCode = options.receiptCode
            this.goodsCode = options.goodsCode
            this.goodsInfo = JSON.parse(options.goodsInfo);
            this.getData();

        }
    },
    methods: {
        async getData() {
            const params = {
                receiptCode: this.receiptCode,
                goodsCode: this.goodsCode,
            }
            const res = await request.get(
                "/crm-octm/v1/receipt/findByReceiptDetails",
                params
            );
            this.batchNumList = res;
            // 计算总数量
            this.totalNum = this.batchNumList.reduce(
                (sum, item) => sum + item.currentReceiptQuantity,
                0
            )
        },
    },
};
</script>
