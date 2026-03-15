<template>
    <bm-layout title="消费记录" :header="true">
        <!-- 消费记录列表容器 -->
        <scroll-view scroll-y="true" class="tab-content" style="height: calc(100vh - 96rpx);">
            <div v-if="orderList.length > 0" class="page-center-card" v-for="(order, index) in orderList" :key="index">
                <div class="card-wrapper">
                    <div class="card-header">
                        <div class="card-subtitle row">
                            <span class="order-type">订单编号：{{ order.batchNo || '未知单号' }}</span>
                        </div>
                    </div>
                    <div class="card-product-scroll">
                        <div class="product-list">
                            <div class="product-item" v-for="(product, pIdx) in (order.productDetailList)" :key="pIdx">
                                <p class="product-name">
                                    <span class="gift-tag" v-if="product.giftFlag === 1">赠品</span>
                                    {{ product.productName }}
                                </p>
                                <div class="card-price-size row">
                                    <span class="size">规格：{{ product.specification }}</span>
                                    <span class="product-price">零售价：¥{{ product.retailPrice > 0 ?
                                        product.retailPrice.toFixed(2) : product.retailPrice }}</span>
                                </div>
                                <div class="card-price-size row">
                                    <span class="size">销售数量：{{ product.number }}</span>
                                    <span class="product-price">销售价：¥{{ product.actualPrice > 0 ?
                                        product.actualPrice.toFixed(2) : product.actualPrice }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="card-header">
                        <div class="card-subtitle row">
                            <span class="order-type">{{ `种类：${order.totalKindQuantity} 数量：${order.totalNumber ?? 0}`
                                }}</span>
                            <span class="order-time">下单金额：¥{{ order.dealAmount > 0
                                ? order.dealAmount.toFixed(2):order.dealAmount }}</span>
                        </div>
                        <div class="card-subtitle row">
                            <span class="order-type">{{ `营业员：${order.createName}` }}</span>
                            <span class="order-time">下单时间：{{ order.createTime }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 空状态 -->
            <view v-if="orderList.length === 0 && !isLoading" class="empty-tip">
                <image class="empty-icon" src="https://via.placeholder.com/80x80?text=空" mode="widthFix" />
                <view class="empty-text">暂无消费记录数据</view>
            </view>

            <!-- 加载中提示 -->
            <view v-if="isLoading" class="loading-tip">
                <image class="loading-icon" src="https://via.placeholder.com/20x20?text=加载" mode="widthFix" />
                <text>加载中...</text>
            </view>
        </scroll-view>
    </bm-layout>
</template>

<script>
import Taro from '@tarojs/taro';
import './index.scss';
import request from "../../../utils/request";

export default {
    data() {
        return {
            orderList: [], // 订单列表
            isLoading: false, // 加载状态
            itemInfo: {}
        };
    },
    onLoad(options) {
        // 接收会员手机号参数（跳转时需传递 memberPhone）
        this.itemInfo = JSON.parse(options.item);
        console.log(JSON.stringify(this.itemInfo))
        // 订单列表
        this.getOrdersList();
    },
    methods: {
        // 获取消费订单列表
        async getOrdersList() {
            const params = {
                terminalCode: Taro.getStorageSync("terminalVoItem").terminalCode,
                createAccount: this.itemInfo.createAccount || '',
                startDate: this.itemInfo.dealDate + ' 00:00:00',
                endDate: this.itemInfo.dealDate + ' 23:59:59',
            };
            this.isLoading = true;
            Taro.showLoading({ title: '加载中...' });
            try {
                const res = await request.get("/crm-octm/v1/delivery/findCreateDeliverys", params);
                this.orderList = res || [];
                Taro.hideLoading();
            } catch (error) {
                Taro.showToast({ title: '加载失败', icon: 'none' });
                Taro.hideLoading();
            } finally {
                this.isLoading = false;
                Taro.hideLoading();
            }
        }
    }
};
</script>
