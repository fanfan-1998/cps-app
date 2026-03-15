<template>
    <bm-layout title="发货单详情" :header="true">
        <view class="page-container">
            <view class="fixed-header">
                <!-- 发货单信息 -->
                <view class="order-info-fixed">
                    <view class="order-info-left">
                        <view class="order-info-left__first">发货单号：{{ warehousingInfo.deliveryCode }}</view>
                        <view class="order-info-left__second">发货时间：{{ warehousingInfo.deliveryTime }}</view>
                    </view>
                    <view :class="['order-status', `order-status-${warehousingInfo.receiptStatus}`]">
                        {{ statusMap[warehousingInfo.receiptStatus] || '未知状态' }}
                    </view>
                </view>
                <!-- 横线分隔 -->
                <view class="divider-line"></view>
                <!-- Tab栏（点击切换逻辑不变） -->
                <view class="tab-header">
                    <view class="tab-item" :class="{ active: currentTab === 0 }" @click="switchTab(0)">
                        <text class="tab-text">订单详情</text>
                        <view class="tab-indicator" :class="{ active: currentTab === 0 }"></view>
                    </view>
                    <view class="tab-item" :class="{ active: currentTab === 1 }" @click="switchTab(1)">
                        <text class="tab-text">入库记录</text>
                        <view class="tab-indicator" :class="{ active: currentTab === 1 }"></view>
                    </view>
                </view>
            </view>

            <!-- 可滚动区域：移除swiper，改用条件渲染 -->
            <scroll-view :scroll-y="true" class="scrollable-content">
                <!-- 第一个Tab：订单详情（通过currentTab控制显示） -->
                <view v-if="currentTab === 0" class="list-container">
                    <view class="list-header-container">
                        <view class="list-header-left">
                            <view class="list-header-left__first">发货商品清单</view>
                        </view>
                        <view class="list-header-right">{{ `数量：${warehousingInfo.totalDeliveryQuantity}
                            种类：${warehousingInfo.totalKindQuantity ?? 0}`
                            }}</view>
                    </view>
                    <view class="list-item" v-for="(item, index) in goodsList" :key="index">
                        <image class="item-image" :src="baseImageUrl + item.primaryPictureUrl + '.id'"
                            mode="scaleToFill">
                        </image>
                        <view class="item-content">
                            <view class="item-title">{{ item.goodsName }}</view>
                            <view class="item-desc">编码：{{ item.goodsCode }}</view>
                            <view class="item-desc">规格：{{ item.spec }}</view>
                            <view class="item-price-total">
                                <view class="product-price"> ¥{{ (item.retailPrice || (100 + Math.random() *
                                    500)).toFixed(2) }}</view>
                                <view class="product-info"> {{ `批次号：${item.batchQuantity} 数量：${item.deliveryQuantity ??
                                    0}`
                                    }}</view>
                            </view>
                        </view>
                    </view>
                </view>

                <!-- 第二个Tab：入库记录（通过currentTab控制显示） -->
                <view v-if="currentTab === 1" class="list-container">
                    <view v-if="noInStoreList.length > 0" class="list-header-container">
                        <view class="list-header-left">
                            <view class="list-header-left__first">待入库商品清单</view>
                        </view>
                        <view class="list-header-right">{{ `数量：${allTotalUnreceivedQuantity}
                            种类：${noInStoreList.length || 0}` }}
                        </view>
                    </view>
                    <view v-if="noInStoreList.length > 0" class="list-item" v-for="(item, index) in noInStoreList"
                        :key="index"
                        @click="goPage(`/views/warehousing-entry/goodsdetail/index?unGoodsInfo=${JSON.stringify(item)}`)">
                        <image class="item-image" :src="baseImageUrl + item.primaryPictureUrl + '.id'"
                            mode="scaleToFill">
                        </image>
                        <view class="item-content">
                            <view class="item-title">{{ item.goodsName }}</view>
                            <view class="item-desc">编码：{{ item.goodsCode }}</view>
                            <view class="item-desc">规格：{{ item.spec }}</view>
                            <view class="item-price-total">
                                <view class="product-price"> ¥{{ (item.retailPrice || (100 + Math.random() *
                                    500)).toFixed(2) }}</view>
                                <view class="product-info"> {{ `批次号：${item.batchDetails.length || 0}
                                    数量：${item.totalUnreceivedQuantity
                                    ??
                                    0}`
                                    }}</view>
                            </view>
                        </view>
                    </view>
                    <view v-if="inStoreList.length > 0" class="list-header-container">
                        <view class="list-header-left">
                            <view class="list-header-left__first">已入库</view>
                        </view>
                    </view>
                    <div v-if="inStoreList.length > 0" class="page-center-card" v-for="(i, index) in inStoreList"
                        :key="index">
                        <div class="card-wrapper">
                            <div class="card-header">
                                <div class="card-subtitle row">
                                    <span class="order-type">入库单号：{{ i.receiptCode || '未知单号' }}</span>
                                </div>
                            </div>
                            <div class="card-product-scroll">
                                <div class="product-list">
                                    <div class="product-item" v-for="(product, pIdx) in (i.detailVos)" :key="pIdx"
                                        @click="goPage(`/views/warehousing-entry/goodsdetail/index?receiptCode=${i.receiptCode}&goodsCode=${product.goodsCode}&goodsInfo=${JSON.stringify(product)}`)">
                                        <p class="product-name">{{ product.goodsName }}</p>
                                        <div class="card-price-size row">
                                            <span class="size">编码:{{ product.goodsCode }}</span>
                                        </div>
                                        <div class="card-price-size row">
                                            <span class="size">规格:{{ product.spec }}</span>
                                            <span class="product-price">¥{{ (product.price || (100 + Math.random() *
                                                500)).toFixed(2) }}</span>
                                        </div>
                                        <div class="card-price-size row">
                                            <span class="product-get">到货数量：{{ i.totalReceivedQuantity }}</span>
                                            <span class="product-recive">本次入库:{{ product.currentReceiptQuantity
                                                }}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="card-header">
                                <div class="card-subtitle row">
                                    <span class="order-type">{{ `种类 ${i.totalKindQuantity} 数量 ${i.totalReceivedQuantity
                                        ??
                                        0}` }}</span>
                                    <span class="order-time">入库时间 {{ i.modifyTime }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </view>
            </scroll-view>

            <!-- 底部固定按钮（不变） -->
            <view v-if="warehousingInfo.receiptStatus == 'not_send' || warehousingInfo.receiptStatus == 'partial'"
                class="bottom-button-container">
                <button class="bottom-button" @click="scanCode">
                    扫码入库
                </button>
            </view>
        </view>
    </bm-layout>
</template>

<script>
import Taro from '@tarojs/taro'
import "./index.scss";
import request from "../../../utils/request";
import goods from '@/store/modules/goods';
import { getBaseUrl } from "util";
import scrollView from 'bm-ui/components/scroll-view';
import {getBaseUrlCrm} from "util/config"

export default {
    data() {
        return {
            currentTab: 0,
            warehousingInfo: {},// 上个界面接收过来的发货单信息
            goodsList: [], // 发货商品列表
            inStoreList: [],// 已入库
            noInStoreList: [],// 未入库
            orderInfo: {},// 要货单信息
            allTotalUnreceivedQuantity: 0,// 总的未入库总数量
            baseImageUrl: getBaseUrl() + '/crm-venus/v1/venus/images/',
            statusMap: {
                start: '待发货',
                not_send: '待收货',
                partial: '部分收货',
                complete: '已收货',
                cancel: '已作废',
            },
            enableClickScanBtn: false,
        }
    },

    async onLoad(options) {
        // 上个界面传过来的发货单信息
        const parsed = JSON.parse(options.deliveryInfo);
        this.warehousingInfo = parsed;
        Taro.showLoading({ title: "加载中..." });
        const mergeResult = this.mergedList();
        await this.getDelivery();
        await this.getInStore();
        // 处理入库和未入库的数据
        const result = this.getUnreceivedSummary(mergeResult.mergedData, this.inStoreList);
        this.noInStoreList = result.items;
        this.allTotalUnreceivedQuantity = result.allTotalUnreceivedQuantity;
        await this.getOrderInfo();
        this.enableClickScanBtn = true;
        Taro.hideLoading();
    },
    methods: {
        switchTab(index) {
            if (this.currentTab !== index) this.currentTab = index
        },
        // 跳转页面
        goPage(url) {
            Taro.navigateTo({ url });
        },
        // 扫码入库
        async scanCode(idOrCode) {
            if (!this.enableClickScanBtn) {
                return;
            }
            const { orderSourceType, orderCode, deliveryList } = this.orderInfo;
            const res = this.orderInfo;
            const targetDelivery = Array.isArray(deliveryList)
                ? deliveryList.find(delivery => {
                    return delivery?.deliveryCode === this.warehousingInfo?.deliveryCode;
                })
                : null;
            const infoData = orderSourceType === "dealer" ? res : { ...targetDelivery, ...res }
            Taro.navigateTo({
                url: '/views/scan-code/index?type=scanCodeWarehousing',
                success: res => {
                    res.eventChannel.emit('getDataWarehousing', {
                        type: 'default',
                        data: infoData,
                    });
                }
            })
        },
        // 查询发货商品清单
        async getDelivery() {
            const params = {
                deliveryCode: this.warehousingInfo.deliveryCode
            }
            const res = await request.get(
                getBaseUrlCrm()+"/crm-oms/v1/api/cps/delivery/findDetailStaticByCode",
                params
            );
            this.goodsList = res;
        },
        // 获取要货单信息
        async getOrderInfo() {
            const idOrCode = this.warehousingInfo.orderCode
            const res = await request.get('/crm-octm/v1/replaceOrderVo/replaceOrderVo/findDetailByIdOrCode', { idOrCode })
            this.orderInfo = res
        },
        // 上个界面传过来的商品数据，处理
        mergedList() {
            // 合并相同goodsCode的商品
            const mergedData = this.warehousingInfo.detailAddList.reduce((acc, item) => {
                // 查找当前goodsCode是否已存在于结果数组中
                const existingItem = acc.find(merged => merged.goodsCode === item.goodsCode);
                if (existingItem) {
                    // 如果已存在，将当前批次信息添加到batchDetails数组
                    existingItem.batchDetails.push({
                        productBatch: item.productBatch,
                        outboundQuantity: item.outboundQuantity,
                    });
                } else {
                    // 如果不存在，创建新的合并对象并添加到结果数组
                    // 复制原对象的属性，同时添加batchDetails数组
                    const newItem = {
                        ...item,
                        batchDetails: [{
                            productBatch: item.productBatch,
                            outboundQuantity: item.outboundQuantity,
                        }]
                    };
                    // 移除原对象中单个批次的相关属性
                    delete newItem.productBatch;
                    delete newItem.outboundQuantity;
                    acc.push(newItem);
                }
                return acc;
            }, []);
            console.log(JSON.stringify(mergedData));
            return {
                mergedData
            }
        },
        // 筛选待入库商品清单（含单个商品总未入库量和所有商品总未入库量）
        getUnreceivedSummary(arrayA, arrayB) {
            const receivedMap = {};
            // 1. 提取数组B中所有已入库的批号及数量
            arrayB.forEach(bItem => {
                bItem.detailVos.forEach(detail => {
                    const key = `${detail.goodsCode}-${detail.productBatch}`;
                    receivedMap[key] = (receivedMap[key] || 0) + detail.currentReceiptQuantity;
                });
            });

            // 2. 处理数组A，计算每个批次的剩余数量及单个商品总未入库数量
            const processedItems = arrayA.map(aItem => {
                const newItem = { ...aItem };
                // 计算每个批次的剩余未入库数量
                const remainingBatches = aItem.batchDetails
                    .map(batch => {
                        const key = `${aItem.goodsCode}-${batch.productBatch}`;
                        const remainingQuantity = batch.outboundQuantity - (receivedMap[key] || 0);
                        return {
                            ...batch,
                            remainingQuantity: Math.max(0, remainingQuantity)
                        };
                    })
                    .filter(batch => batch.remainingQuantity > 0);

                // 单个商品的总未入库数量
                const totalUnreceivedQuantity = remainingBatches.reduce(
                    (sum, batch) => sum + batch.remainingQuantity,
                    0
                );
                newItem.batchDetails = remainingBatches;
                newItem.totalUnreceivedQuantity = totalUnreceivedQuantity;
                return newItem;
            });

            // 3. 计算所有商品的未入库总数量（累加每个商品的totalUnreceivedQuantity）
            const allTotalUnreceivedQuantity = processedItems.reduce(
                (total, item) => total + item.totalUnreceivedQuantity,
                0
            );

            // 返回结果（包含处理后的商品列表和总未入库数量）
            const result = {
                items: processedItems,
                allTotalUnreceivedQuantity: allTotalUnreceivedQuantity
            };

            console.log(JSON.stringify(result));
            return result;
        },
        // 查询入库记录
        async getInStore() {
            const params = {
                deliveryCode: this.warehousingInfo.deliveryCode
            }
            const res = await request.get(
                "/crm-octm/v1/receipt/findByDeliveryCodeStatistic",
                params
            );
            this.inStoreList = res;
        },
    },

}
</script>