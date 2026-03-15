<template>
    <bm-layout title="发货单" :header="true">
        <div class="search-box">
            <input type="text" v-model="searchParams.keyword" placeholder="请输入商品价格、商品名称、商品编码">
            <div class="search-button" @click="searchList">
                <span>查询</span>
            </div>
            <div class="search-button" @click="resetPagination">
                <span>重置</span>
            </div>
        </div>
        <!-- Tab切换区-->
        <div class="tabs">
            <div class="tab" @click="changeTabSelected(i.dictCode)" v-for="i in tabs" :key="i.dictCode"
                :class="{ 'active': searchParams.receiptStatus === i.dictCode }">
                {{ i.dictValue }}
            </div>
        </div>

        <!-- 空数据提示 -->
        <div v-if="showNotDataImage" class="not-data-box">
            <img src="../../../assets/images/not-order.png" style="width: 253px;height: 200px;" alt="暂无订单">
            <div style="font-size: 14px;">暂无订单信息</div>
        </div>

        <!-- 卡片列表区-->
        <div class="page" v-if="listData.length">
            <scroll-view :scroll-y="true" scroll-with-animation @scrolltolower="listScroll" style="height: 85vh; "
                :scroll-top="0" :lower-threshold="50" :upper-threshold="50">
                <div class="page-center">
                    <div class="page-center-card" v-for="(i, index) in listData" :key="index">
                        <div class="card-wrapper"
                            @click="goPage(`/views/warehousing-entry/detail/index?deliveryInfo=${JSON.stringify(i)}`)">
                            <!-- 卡片上部文字：订单基础信息 -->
                            <div class="card-header">
                                <div class="card-subtitle row">
                                    <span class="order-type">发货单号：{{ i.deliveryCode }}</span>
                                    <span :class="['order-time', 'order-status', `order-status-${i.receiptStatus}`]">
                                        {{ statusMap[i.receiptStatus] || '未知状态' }}
                                    </span>
                                </div>
                            </div>
                            <!-- 卡片中间：横向滑动商品列表 -->
                            <div class="card-product-scroll">
                                <div class="product-list">
                                    <!-- 商品项：若接口返回商品列表用i.products，这里先模拟默认结构 -->
                                    <div class="product-item" v-for="(product, pIdx) in (i.products || i.detailAddList)"
                                        :key="pIdx">
                                        <p class="product-name">{{ product.goodsName }}</p>
                                        <div class="card-price-size row">
                                            <span class="size">{{ product.spec }}</span>
                                            <span class="product-price">¥{{ (product.price || (100 +
                                                Math.random() * 500)).toFixed(2) }}</span>
                                        </div>
                                        <div class="card-price-size row">
                                            <span class="product-get">本次要货：{{ product.deliveryQuantity }}</span>
                                            <span class="product-recive">本次发货:{{ product.outboundQuantity }}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <!-- 横线分隔 -->
                            <view class="divider-line"></view>
                            <div class="scan-code-btn">
                                <view class="product-type">{{ `数量 ${i.totalDeliveryQuantity}
                                    种类 ${i.totalKindQuantity}`
                                    }}
                                </view>
                                <view v-if="i.receiptStatus == 'not_send' || i.receiptStatus == 'partial'"
                                    class="btn-style" @click.stop="scanCode(i)">
                                    <image style="width: 16px;height: 16px;margin-right: 4px;"
                                        src="../../../assets/images/code.png" />
                                    扫码入库
                                </view>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- 上拉加载提示 -->
                <div class="load-more" v-if="isLoading">加载中...</div>
            </scroll-view>
        </div>
    </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import request from "../../../utils/request";
import {getBaseUrlCrm} from "util/config"

export default {
    name: "index",
    components: {},
    data() {
        return {
            showNotDataImage: false,
            listData: [],
            pagination: {
                page: 1,
                size: 10,
                totalPage: 0,
            },
            searchParams: {
                receiptStatus: 'not_send',
                keyword: '',
            },
            tabs: [
                { dictCode: "", dictValue: '全部' },
                { dictCode: "not_send", dictValue: '待收货' },
                { dictCode: "partial", dictValue: '部分收货' },
                { dictCode: "complete", dictValue: '已收货' },
                { dictCode: "cancel", dictValue: '已作废' },
            ],
            statusMap: {
                start: '待发货',
                not_send: '待收货',
                partial: '部分收货',
                complete: '已收货',
                cancel: '已作废',
            },
            isLoading: false, // 新增：加载状态
        };
    },
    created() {
        this.getData();
    },
    methods: {
        // 跳转页面
        goPage(url) {
            Taro.navigateTo({ url });
        },

        // 切换Tab：新增“重置分页+重新加载”逻辑
        changeTabSelected(value) {
            this.searchParams.receiptStatus = value;
            // 切换Tab时重置数据和分页
            this.pagination.page = 1;
            this.listData = [];
            this.getData();
        },

        // 获取数据：新增加载状态控制
        async getData() {
            this.isLoading = true; // 开始加载
            const params = {
                ...this.pagination,
                ...this.searchParams,
                deliveryPartyCode: Taro.getStorageSync("terminalVoItem").terminalCode,
            };
            try {
                Taro.showLoading({ title: "加载中..." });
                const res = await request.get(
                    getBaseUrlCrm() + "/crm-oms/v1/api/cps/delivery/findDeliveryByPage",
                    params
                );
                // 分页数据拼接（保留原有逻辑）
                this.listData = [...this.listData, ...res.records];
                this.pagination.totalPage = res.total;
            } catch (error) {
                Taro.showToast({ title: "数据加载失败", icon: "none" });
                console.error("订单数据请求失败：", error);
            } finally {
                this.isLoading = false; // 结束加载
                this.showNotDataImage = !this.listData.length; // 控制空数据显示
                Taro.hideLoading();
            }

        },

        async scanCode(item) {
            Taro.showLoading({ title: '获取订单信息' })
            console.log(item);
            const res = await request.get('/crm-octm/v1/replaceOrderVo/replaceOrderVo/findDetailByIdOrCode', { idOrCode: item.orderCode })
            Taro.hideLoading()
            const { orderSourceType, orderCode, deliveryList } = res;
            const targetDelivery = Array.isArray(deliveryList)
                ? deliveryList.find(delivery => {
                    return delivery?.deliveryCode === item?.deliveryCode;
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

        // 上拉加载：新增“加载状态判断”（防止重复请求）
        listScroll() {
            const { page, totalPage } = this.pagination;
            // 仅当“不在加载中”且“还有下一页”时触发
            if (!this.isLoading && page < totalPage) {
                this.pagination.page += 1;
                this.getData();
            }
        },
        // 重置
        resetPagination() {
            // 切换Tab时重置数据和分页
            this.pagination.page = 1;
            this.pagination.totalPage = 0;
            this.searchParams.keyword = '';
            this.listData = [];
            this.getData();
        },
        // 查询
        searchList() {
            // 切换Tab时重置数据和分页
            this.pagination.page = 1;
            this.pagination.totalPage = 0;
            this.listData = [];
            this.getData();
        }
    },
};
</script>
