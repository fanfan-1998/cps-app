<!-- index.vue -->
<template>
    <bm-layout title="会员详情" :header="true">
        <view class="tab-header">
            <view class="tab-item" :class="{ active: currentTab === 0 }" @tap="switchTab(0)">
                <view class="tab-text">会员详情</view>
                <view class="tab-indicator"></view>
            </view>
            <view class="tab-item" :class="{ active: currentTab === 1 }" @tap="switchTab(1)">
                <view class="tab-text">消费记录</view>
                <view class="tab-indicator"></view>
            </view>
            <!-- <view class="tab-item" :class="{ active: currentTab === 2 }" @tap="switchTab(2)">
                <view class="tab-text">积分流水</view>
                <view class="tab-indicator"></view>
            </view> -->
            <view class="tab-item" :class="{ active: currentTab === 3 }" @tap="switchTab(3)">
                <view class="tab-text">商品购买记录</view>
                <view class="tab-indicator"></view>
            </view>
        </view>
        <!-- 完善下拉刷新和上拉加载配置 -->
        <scroll-view scroll-y="true" class="tab-content" style="height: 85vh;" :refresher-enabled="currentTab === 2"
            :refresher-threshold="100" :refresher-default-style="refresherDefaultStyle"
            :refresher-background="refresherBackground" :refresher-triggered="isRefreshing"
            @refresherpulling="onRefresherPulling" @refresherrefresh="onRefresherRefresh"
            @refresherrestore="onRefresherRestore" @refresherabort="onRefresherAbort" @scrolltolower="onScrollToLower">
            <block v-if="currentTab === 0">
                <!-- 会员详情内容-->
                <view class="detail-content">
                    <view class="detail-item-title">
                        基本信息
                    </view>
                    <view class="detail-item">
                        <text class="label">姓名与手机号：</text>
                        <text>{{ `${memberInfo.memberName} ${memberInfo.memberPhone}` }}</text>
                    </view>
                    <view class="detail-item">
                        <text class="label">建档时间：</text>
                        <text>{{ memberInfo.createTime }} 建档</text>
                    </view>
                    <view class="detail-item-title">
                        积分信息
                    </view>
                    <view class="detail-item">
                        <text class="label">可用积分余额：</text>
                        <text>{{ memberInfo.availablePoints || 0 }}积分</text>
                    </view>
                    <view class="detail-item">
                        <text class="label">流水积分余额：</text>
                        <text>{{ memberInfo.frozePoints || 0 }}积分</text>
                    </view>
                    <view class="detail-item-title">
                        消费信息
                    </view>
                    <view class="detail-item">
                        <text class="label">累计消费次数：</text>
                        <text>{{ memberInfo.totalConsumeNum || 0 }}次</text>
                    </view>
                    <view class="detail-item">
                        <text class="label">累计消费金额：</text>
                        <text>￥{{ memberInfo.totalConsumeAmt || 0 }}</text>
                    </view>
                    <view class="detail-item">
                        <text class="label">最近消费时间：</text>
                        <text>{{ memberInfo.lastConsumeTime || '-' }}</text>
                    </view>
                    <view class="detail-item">
                        <text class="label">最近消费金额：</text>
                        <text>￥{{ memberInfo.lastConsumeAmt || 0 }}</text>
                    </view>
                </view>
            </block>
            <block v-if="currentTab === 1">
                <div v-if="orderList.length > 0" class="page-center-card" v-for="(order, index) in orderList"
                    :key="index">
                    <div class="card-wrapper">
                        <div class="card-header">
                            <div class="card-subtitle row">
                                <span class="order-type">订单编号：{{ order.batchNo || '未知单号' }}</span>
                            </div>
                        </div>
                        <div class="card-product-scroll">
                            <div class="product-list">
                                <div class="product-item" v-for="(product, pIdx) in (order.productDetailList)"
                                    :key="pIdx">
                                    <p class="product-name">
                                        <span class="gift-tag" v-if="product.giftFlag === 1">赠品</span>
                                        {{ product.productName }}
                                    </p>
                                    <div class="card-price-size row">
                                        <span class="size">规格：{{ product.specification }}</span>
                                        <span class="product-price">零售价：¥{{ product.retailPrice > 0 ?
                                            product.retailPrice.toFixed(2):product.retailPrice }}</span>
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
                                <span class="order-time">下单金额：¥{{ (order.dealAmount || (100 + Math.random() *
                                    500)).toFixed(2) }}</span>
                            </div>
                            <div class="card-subtitle row">
                                <span class="order-type">{{ `营业员：${order.createName}` }}</span>
                                <span class="order-time">下单时间：{{ order.createTime }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </block>
            <block v-if="currentTab === 2">
                <!-- 积分流水内容 -->
                <view v-if="pointList.length > 0" class="point-card" v-for="(item, index) in pointList" :key="index">
                    <view class="point-card-left">
                        <text class="point-value"
                            :class="item.adjustIntegral > 0 ? 'point-increase' : 'point-decrease'">
                            {{ item.adjustIntegral ? (item.adjustIntegral > 0 ? '+' + item.adjustIntegral :
                                item.adjustIntegral) : 0 }}
                        </text>
                        <text class="point-type">{{ mall_integral_group_type[item.adjustGroup] }}</text>
                    </view>
                    <view class="point-card-right">
                        <view class="point-desc">{{ item.adjustTypeName || '无' }}</view>
                        <view class="point-detail">流水编号: {{ item.flowNo || '无' }}</view>
                        <view class="point-date">日期：{{ formatDate(item.modifyTime) }}</view>
                    </view>
                </view>
                <!-- 空状态 -->
                <view v-if="pointList.length === 0 && !isLoading" class="empty-tip">
                    <image class="empty-icon" src="https://via.placeholder.com/80x80?text=空" mode="widthFix" />
                    <view class="empty-text">暂无积分流水数据</view>
                </view>

                <!-- 加载中提示（带加载动画） -->
                <view v-if="isLoading" class="loading-tip">
                    <image class="loading-icon" src="https://via.placeholder.com/20x20?text=加载" mode="widthFix"
                        :animation="loadingAnimation" />
                    <text>加载中...</text>
                </view>
                <!-- 没有更多数据提示 -->
                <view v-if="pointList.length > 0 && !hasMore && !isLoading" class="no-more-tip">
                    <text>没有更多数据了</text>
                </view>
            </block>
            <block v-if="currentTab === 3">
                <view class="goods-list">
                    <view v-for="(item, index) in goodsList" :key="index" class="list-item"
                        @click="handleItemClick(item)">
                        <view class="goods-info">
                            <image v-if="item.materialPicture" class="item-image"
                                :src="baseImageUrl + item.materialPicture + '.id'" mode="scaleToFill"></image>
                            <image v-else class="item-image" mode="scaleToFill"></image>
                            <view class="item-content ">
                                <view class="item-title">{{ item.productName }}</view>
                                <view class="item-desc">编码：{{ item.productCode }}</view>
                                <view class="item-desc">规格：{{ item.specification }}</view>
                                <view class="product-price"> 零售价：¥{{ (item.retailPrice || (100 + Math.random() *
                                    500)).toFixed(2) }}</view>
                            </view>
                        </view>
                        <view class="divider-line"></view>
                        <view class="order-info">
                            <view class="order-line">
                                <view class="info-item">
                                    <span class="label">销售总额：￥{{ (item.actualTotalAmount || (100 + Math.random() *
                                        500)).toFixed(2) }}</span>
                                    <span class="label">购买次数：{{ item.buyTotalQuantity || 0 }}</span>
                                </view>
                                <view class="info-item">
                                    <span class="label">销售数量：{{ item.saleTotalQuantity }}</span>
                                    <span class="label">赠品数量：{{ item.giftTotalQuantity }}</span>
                                </view>
                            </view>
                        </view>
                    </view>
                    <view class="empty-tip" v-if="goodsList.length === 0">
                        <image class="empty-icon" src="https://via.placeholder.com/80x80?text=空" mode="widthFix" />
                        <view class="empty-text">暂无商品数据</view>
                    </view>
                </view>
            </block>
        </scroll-view>
    </bm-layout>
</template>

<script>
import Taro from '@tarojs/taro';
import './index.scss';
import request from "../../../utils/request";
import { getBaseUrl } from "util";

export default {
    data() {
        return {
            currentTab: 0, // 默认选中第一个 tab
            memberInfo: {},
            orderList: [], // 订单列表
            goodsList: [], // 购买商品
            baseImageUrl: getBaseUrl() + '/crm-venus/v1/venus/images/',
            pointList: [], // 积分列表
            // 下拉刷新相关配置
            refresherDefaultStyle: 'black',
            refresherBackground: '#f5f5f5',
            // 分页相关配置
            pageNumber: 1, // 当前页码
            pageSize: 10, // 每页条数
            hasMore: true, // 是否还有更多数据
            isLoading: false, // 是否正在加载中
            isRefreshing: false, // 是否正在刷新中
            loadingAnimation: {}, // 加载动画
            refreshTimer: null, // 刷新定时器（防止刷新过快）
            loadMoreTimer: null, // 加载更多定时器（防止重复触发）
            mall_integral_group_type: {
                '1': '上账',
                '2': '使用',
                '3': '占用',
                '4': '冻结',
                '5': '失效',
            }

        };
    },
    onLoad(options) {
        this.memberInfo = JSON.parse(options.memberInfo);
        this.getMemberOrdersList();
        this.getMemberGoodsList();
        // // 初始化加载积分列表
        // this.getMemberPointsList();
        // // 初始化加载动画
        // this.initLoadingAnimation();
    },
    methods: {
        switchTab(index) {
            this.currentTab = index;
            // 切换到积分列表时，如果还没有数据，就加载数据
            if (index === 2 && this.pointList.length === 0) {
                this.getMemberPointsList();
            }
        },
        // 初始化加载动画
        initLoadingAnimation() {
            this.loadingAnimation = Taro.createAnimation({
                duration: 1000,
                timingFunction: 'linear',
                delay: 0,
                transformOrigin: '50% 50% 0'
            }).rotate(360).step();
            // 循环动画
            setInterval(() => {
                this.loadingAnimation = Taro.createAnimation({
                    duration: 1000,
                    timingFunction: 'linear',
                    delay: 0,
                    transformOrigin: '50% 50% 0'
                }).rotate(360).step();
            }, 1000);
        },
        // 格式化日期
        formatDate(dateStr) {
            if (!dateStr || dateStr === 'null' || dateStr === 'undefined') return '-';
            const compatibleDateStr = dateStr.replace(/-/g, '/').replace('T', ' ');
            const date = new Date(compatibleDateStr);
            // 验证日期有效性，避免无效日期导致显示错误
            if (isNaN(date.getTime())) {
                console.warn(`无效的日期格式：${dateStr}`);
                return dateStr; // 保留原始字符串，避免显示空白
            }
            // 格式化输出为 "yyyy-MM-dd HH:mm"（用户友好格式）
            const year = date.getFullYear();
            const month = (date.getMonth() + 1).toString().padStart(2, '0');
            const day = date.getDate().toString().padStart(2, '0');
            const hours = date.getHours().toString().padStart(2, '0');
            const minutes = date.getMinutes().toString().padStart(2, '0');

            return `${year}-${month}-${day} ${hours}:${minutes}`;
        },
        // 获取消费订单列表
        async getMemberOrdersList() {
            const params = {
                terminalCode: Taro.getStorageSync("terminalVoItem").terminalCode,
                memberPhone: this.memberInfo.memberPhone,
            }
            Taro.showLoading({ title: '加载中...' })
            try {
                const res = await request.get("/crm-octm/v1/delivery/findMemberDeliverys", params)
                this.orderList = res || [];
            } catch (error) {
                Taro.showToast({ title: '加载失败', icon: 'none' });
                console.error('获取消费订单失败：', error);
            } finally {
                Taro.hideLoading();
            }
        },
        // 获取购买商品列表
        async getMemberGoodsList() {
            const params = {
                terminalCode: Taro.getStorageSync("terminalVoItem").terminalCode,
                memberPhone: this.memberInfo.memberPhone,
            }
            Taro.showLoading({ title: '加载中...' })
            try {
                const res = await request.get("/crm-octm/v1/delivery/findMemberBuyProductsStatic", params)
                this.goodsList = res || [];
            } catch (error) {
                Taro.showToast({ title: '加载失败', icon: 'none' });
                console.error('获取购买商品列表失败：', error);
            } finally {
                Taro.hideLoading();
            }
        },
        // 获取积分流水列表
        async getMemberPointsList(refresh = false) {
            // 防止重复加载
            if (this.isLoading) return;

            // 刷新时重置状态
            if (refresh) {
                this.pageNumber = 1;
                this.pointList = [];
                this.hasMore = true;
            }

            // 没有更多数据时直接返回
            if (!this.hasMore && !refresh) return;
            this.isLoading = true;
            const params = {
                memberCode: this.memberInfo.memberCode,
                pageSize: this.pageSize,
                pageNumber: this.pageNumber,
            }
            try {
                const res = await request.get("/crm-mall-integral/v1/applet/member/integral/findFlowsByConditions", params)
                // 适配接口返回格式（records 为列表，total 为总数）
                const dataList = Array.isArray(res?.records) ? res.records : [];
                const total = res?.total || 0;
                // 处理数据
                if (refresh) {
                    this.pointList = dataList;
                    // 刷新成功提示（可选）
                    if (dataList.length > 0) {
                        Taro.showToast({ title: '刷新成功', icon: 'success', duration: 1000 });
                    }
                } else {
                    // 上拉加载时拼接数据
                    this.pointList = [...this.pointList, ...dataList];
                }
                // 判断是否还有更多数据
                this.hasMore = this.pointList.length < total;
                // 页码自增（只有当当前页有数据时）
                if (dataList.length === this.pageSize) {
                    this.pageNumber++;
                }
                // 空数据提示
                if (this.pointList.length === 0 && !refresh) {
                    Taro.showToast({ title: '暂无积分流水数据', icon: 'none' });
                }

            } catch (error) {
                Taro.showToast({ title: '积分数据加载失败', icon: 'none', duration: 1500 });
                console.error('获取积分流水失败：', error);
            } finally {
                this.isLoading = false;
                // 刷新完成后重置刷新状态
                if (refresh) {
                    this.isRefreshing = false;
                    // 停止下拉刷新动画（兼容多端）
                    Taro.stopPullDownRefresh();
                    // 清除刷新定时器
                    if (this.refreshTimer) {
                        clearTimeout(this.refreshTimer);
                        this.refreshTimer = null;
                    }
                } else {
                    // 清除加载更多定时器
                    if (this.loadMoreTimer) {
                        clearTimeout(this.loadMoreTimer);
                        this.loadMoreTimer = null;
                    }
                }
            }
        },
        // 下拉刷新相关方法
        onRefresherPulling() {
            // 下拉过程中触发，可添加下拉进度提示
            console.log('下拉中...');
        },
        onRefresherRefresh() {
            // 下拉刷新触发（添加防抖处理）
            if (this.refreshTimer) {
                clearTimeout(this.refreshTimer);
            }
            this.refreshTimer = setTimeout(() => {
                this.isRefreshing = true;
                this.getMemberPointsList(true);
            }, 300); // 300ms防抖，防止快速触发
        },
        onRefresherRestore() {
            // 刷新完成后恢复状态（下拉刷新动画结束）
            this.isRefreshing = false;
            Taro.stopPullDownRefresh();
            console.log('刷新恢复');
        },
        onRefresherAbort() {
            // 刷新被中断（用户取消下拉）
            this.isRefreshing = false;
            Taro.stopPullDownRefresh();
            // 清除定时器
            if (this.refreshTimer) {
                clearTimeout(this.refreshTimer);
                this.refreshTimer = null;
            }
            console.log('刷新中断');
        },
        // 上拉加载更多（完善防抖和状态判断）
        onScrollToLower() {
            // 条件判断：积分列表 + 不在加载中 + 有更多数据 + 不在刷新中
            if (this.currentTab === 2 && !this.isLoading && this.hasMore && !this.isRefreshing) {
                // 添加防抖处理，防止滚动到底部多次触发
                if (this.loadMoreTimer) {
                    clearTimeout(this.loadMoreTimer);
                }
                this.loadMoreTimer = setTimeout(() => {
                    this.getMemberPointsList();
                }, 500);
            }
        },
        // 商品点击事件
        handleItemClick(item) {
            console.log('商品点击：', item);
        }
    },
    // 页面生命周期钩子
    onUnload() {
        // 页面卸载时清理所有状态和定时器
        this.isLoading = false;
        this.isRefreshing = false;
        if (this.refreshTimer) {
            clearTimeout(this.refreshTimer);
            this.refreshTimer = null;
        }
        if (this.loadMoreTimer) {
            clearTimeout(this.loadMoreTimer);
            this.loadMoreTimer = null;
        }
        Taro.stopPullDownRefresh();
    },
    // 页面隐藏时停止加载
    onHide() {
        this.isLoading = false;
        this.isRefreshing = false;
        Taro.stopPullDownRefresh();
    }
};
</script>
