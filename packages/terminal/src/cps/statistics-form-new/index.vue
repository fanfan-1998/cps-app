<template>
    <view class="page-container">
        <!-- 自定义导航栏 -->
        <view class="custom-navbar" :style="{ height: headerHeight + 'rpx', paddingTop: statusBarHeight + 'px' }">
            <view class="navbar-content">
                <view class="navbar-back" @click="handleBack">
                    <image class="back-icon" src="../../assets/images/arrow_left.png" mode="widthFix" />
                </view>
                <view class="navbar-title">销售报表</view>
                <view class="navbar-placeholder"></view>
            </view>
        </view>
        <!-- 内容区域 -->
        <view class="content-wrapper" :style="{ paddingTop: headerHeight + 'rpx' }">
            <!-- 底层容器：根据弹窗状态添加滚动锁定类 -->
            <view class="report-container" :class="{ 'modal-open': isModalOpen }"
                :catchtouchmove="isModalOpen ? 'preventTouchMove' : null">
                <!-- 筛选栏 -->
                <view class="filter-bar" :style="{ top: (headerHeight - 2) + 'rpx' }">
                    <picker class="filter-select" mode="selector" :range="salesmanList" range-key="fullName"
                        :value="salesmanIndex" @change="handleSalesmanChange">
                        <view class="select-content">
                            <image class="select-icon" src="../../assets/images/xuanzeren.png" mode="widthFix" />
                            <span>{{ salesmanList.length > 0 ? salesmanList[salesmanIndex].fullName : '全部营业员' }}</span>
                        </view>
                    </picker>
                    <!-- 时间范围筛选器 -->
                    <view class="date-range-picker" @click.stop="openDatePicker">
                        <view class="select-content">
                            <image class="select-icon" src="../../assets/images/shijianxuanzeqi.png" mode="widthFix" />
                            <span>{{ dateRangeText }}</span>
                        </view>
                    </view>
                </view>
                <!-- 统计卡片 -->
                <view class="stats-card">
                    <view class="card-header">
                        <view class="card-title">今日销售额</view>
                        <view class="update-time" @click="refreshData">更新于：{{ lastUpdateTime }}</view>
                    </view>
                    <view class="today-container">
                        <view class="today-sales">
                            <text class="currency">¥</text>
                            <text class="amount">{{ todaySales }}</text>
                        </view>
                    </view>
                    <view class="divider-line"></view>
                    <view class="card-header">
                        <view class="card-title">销售统计概览</view>
                    </view>
                    <view class="stats-bar">
                        <view class="stat-item">
                            <view class="stat-label">销售总额</view>
                            <view class="stat-value-container ">
                                <text class="stat-value-currency">¥</text>
                                <view class="stat-value">{{ totalSales }}</view>
                            </view>
                        </view>
                        <view class="stat-item">
                            <view class="stat-label">订单数量</view>
                            <view class="stat-value">{{ totalOrders }}</view>
                        </view>
                        <view class="stat-item">
                            <view class="stat-label">卖品数量</view>
                            <view class="stat-value">{{ productCount }}</view>
                        </view>
                        <view class="stat-item">
                            <view class="stat-label">赠品数量</view>
                            <view class="stat-value">{{ giftCount }}</view>

                        </view>
                    </view>
                </view>
                <!-- 折线图 -->
                <view v-if="showLine" class="echarts-card">
                    <e-chart ref="vueref0" canvas-id="line-canvas" />
                </view>
                <!-- 标签栏 -->
                <view class="tab-bar" :style="{ top: (headerHeight + filterBarHeight - 16) + 'rpx' }">
                    <view v-for="(tab, index) in tabList" :key="index" class="tab-item"
                        :class="{ active: activeTab === index }" @click="switchTab(index)">
                        <view class="tab-text">{{ tab.name }}</view>
                        <view class="sort-arrows">
                            <image class="arrow-icon" src="../../assets/images/arrow-up.png" mode="widthFix"
                                :class="{ active: sortType === 'asc' && activeTab === index }" />
                            <image class="arrow-icon" src="../../assets/images/arrow-down.png" mode="widthFix"
                                :class="{ active: sortType === 'desc' && activeTab === index }" />
                        </view>
                        <view class="tab-indicator" :class="{ active: activeTab === index }"></view>
                    </view>
                </view>
                <!-- 列表内容 -->
                <view class="list-container" :style="{ marginBottom: (bottomSafeHeight + 20) + 'rpx' }">
                    <!-- 销售明细列表 -->
                    <view v-if="activeTab === 0" class="sales-list">
                        <view v-for="(item, index) in salesList" :key="index" class="list-item"
                            @click="handleItemClick(item)">
                            <view class="date-tag">
                                <view class="date">{{ item.dealDate }}</view>
                                <span class="salesman">{{ item.saleNamesStr || '' }}</span>
                            </view>
                            <view class="order-info">
                                <view class="order-line">
                                    <view class="info-item">
                                        <span class="label">销售总额：￥{{ (item.dealTotalAmount || (100 +
                                            Math.random() * 500)).toFixed(2) }}</span>
                                        <span class="label">订单数量：{{ item.dealQuantity }}</span>
                                    </view>
                                    <view class="info-item">
                                        <span class="label">卖品数量：{{ item.saleTotalQuantity }}</span>
                                        <span class="label">赠品数量：{{ item.giftTotalQuantity }}</span>
                                    </view>
                                </view>
                            </view>
                        </view>
                        <view class="empty-tip" v-if="salesList.length === 0">
                            <image class="empty-icon" src="https://via.placeholder.com/80x80?text=空" mode="widthFix" />
                            <view class="empty-text">暂无销售数据</view>
                        </view>
                    </view>
                    <!-- 商品明细列表 -->
                    <view v-if="activeTab === 1" class="goods-list">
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
                                        <span class="label">销售总额：￥{{ (item.actualTotalAmount || (100 +
                                            Math.random() * 500)).toFixed(2) }}</span>
                                        <span class="label">均价：{{ item.averagePriceStr }}</span>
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
                </view>
            </view>
            <!-- 日期选择弹窗（彻底修复滚动冲突） -->
            <view class="date-picker-modal" v-if="showDatePicker">
                <!-- 遮罩层：拦截所有触摸滑动事件，阻止底层滚动 -->
                <view class="modal-mask" @click.stop="showDatePicker = false" @touchmove.stop.prevent="preventTouchMove"
                    catchtouchmove="true"></view>
                <!-- 弹窗内容区：去掉 @click.stop，避免拦截内部滚动 -->
                <view class="modal-content">
                    <!-- 日期范围显示 -->
                    <view class="date-range-display">
                        <view class="range-text">
                            当前选择：
                        </view>
                        <view class="highlight">{{ startDate }} 至 {{ endDate || '至今' }}</view>
                    </view>
                    <!-- 快捷时间选项（可左右滚动） -->
                    <view class="quick-date-container">
                        <scroll-view class="quick-date-scroll" scroll-x="true" style="width: 100%;" enable-flex="true"
                            @touchmove.stop>
                            <view class="quick-date-items-wrapper">
                                <view v-for="(item, index) in quickDateOptions" :key="index" class="quick-date-item"
                                    :class="{ active: selectedQuickDate === index }"
                                    @click.stop="handleQuickDateSelect(index)">
                                    {{ item.name }}
                                </view>
                            </view>
                        </scroll-view>
                    </view>
                    <!-- 日历导航 -->
                    <view class="calendar-header">
                        <view class="month-nav">
                            <view class="nav-btn" @click="prevMonth">
                                <image src="../../assets/images/arrow_left.png" style="width: 48rpx;" mode="widthFix" />
                            </view>
                            <view class="current-month">{{ currentYear }}年{{ currentMonth }}月</view>
                            <view class="nav-btn" @click="nextMonth">
                                <image src="../../assets/images/arrow_right.png" style="width: 48rpx;"
                                    mode="widthFix" />
                            </view>
                        </view>
                    </view>
                    <!-- 星期标题 -->
                    <view class="weekdays">
                        <view class="weekday-item">日</view>
                        <view class="weekday-item">一</view>
                        <view class="weekday-item">二</view>
                        <view class="weekday-item">三</view>
                        <view class="weekday-item">四</view>
                        <view class="weekday-item">五</view>
                        <view class="weekday-item">六</view>
                    </view>
                    <!-- 日历日期网格 -->
                    <view class="calendar-grid">
                        <view v-for="(day, index) in calendarDays" :key="index" class="calendar-day" :class="{
                            'empty': !day.date,
                            'past': day.isPast && !day.isSelected,
                            'today': day.isToday,
                            'selected': day.isSelected,
                            'start-date': day.isStartDate,
                            'end-date': day.isEndDate,
                            'in-range': day.isInRange,
                            'disabled': day.isDisabled
                        }" @click.stop="handleDateClick(day)">
                            <view class="day-number">{{ day.date }}</view>
                        </view>
                    </view>
                    <!-- 底部按钮 -->
                    <view class="modal-footer">
                        <view class="cancel-btn" @click.stop="showDatePicker = false">取消</view>
                        <view class="confirm-btn" @click.stop="confirmDateRange">确认</view>
                    </view>
                </view>
            </view>
        </view>
    </view>
</template>
<script>
import Taro from "@tarojs/taro";
import './index.scss';
import { getBaseUrl } from "util";
import request from "../../utils/request"

import { EChart } from "./echarts4taro3";
import * as echarts from "./echarts4taro3/assets/echarts.js";
import { loadEcharts } from './echarts4taro3/common/index.js';
loadEcharts(echarts);

export default {
    name: 'SalesReport',
    components: {
        EChart
    },
    data() {
        const now = new Date();
        const today = this.formatDate(now);
        const currentYear = now.getFullYear();
        const currentMonth = now.getMonth() + 1;
        const monthStart = this.formatDate(new Date(currentYear, currentMonth - 1, 1)); // 本月1号
        const defaultMonthEnd = this.formatDate(now);
        // 默认时间范围：本月1号 至 今天
        const defaultRange = {
            startDate: monthStart,
            endDate: today,
            text: `${monthStart} - ${defaultMonthEnd}`,
            quickIndex: 4 // 对应"本月"快捷选项
        };

        return {
            baseImageUrl: getBaseUrl() + '/crm-venus/v1/venus/images/',
            // 基础配置
            salesmanList: [],
            selectedSalesman: {},
            salesmanIndex: 0,
            lastUpdateTime: this.formatDate(now, 'HH:mm'),
            // 时间选择配置
            showDatePicker: false,
            isModalOpen: false, // 控制底层滚动锁定
            scrollTop: 0, // 保存滚动位置
            quickDateOptions: [
                { name: '今天' },
                { name: '昨天' },
                { name: '本周' },
                { name: '上周' },
                { name: '本月' },
                { name: '上月' },
                { name: '近7天' },
                { name: '近30天' }
            ],
            selectedQuickDate: defaultRange.quickIndex, // 默认选中"本月"
            startDate: defaultRange.startDate, // 开始日期
            endDate: defaultRange.endDate, // 结束日期
            dateRangeText: defaultRange.text, // 显示文本
            // 日历配置
            currentYear,
            currentMonth,
            calendarDays: [], // 日历日期数组
            minDate: '2000-01-01', // 最小可选日期
            maxDate: today, // 最大可选日期（今天）
            // 统计数据
            todaySales: 0,
            totalSales: 0,
            totalOrders: 0,
            productCount: 0,
            giftCount: 0,
            // 标签切换
            tabList: [{ name: '销售明细' }, { name: '商品明细' }],
            activeTab: 0,
            sortType: 'desc',
            // 列表数据
            salesList: [],
            // 商品明细
            goodsList: [],
            // 是否显示折线图
            showLine: false,
            // 导航栏高度（用于筛选栏吸顶定位）
            headerHeight: 88, // 默认值 88rpx (44px * 2)
            statusBarHeight: 0, // 状态栏高度（px）
            filterBarHeight: 108, // 筛选栏高度（rpx）：padding-top(20) + 内容(68) + padding-bottom(20)
            bottomSafeHeight: 0, // 底部安全区域高度（rpx）
        };
    },
    async mounted() {
        // 获取系统信息，计算导航栏高度
        this.calculateHeaderHeight();
        // 初始化日历
        this.generateCalendar();
        // 获取营业员列表
        await this.getSaleManData();
        this.getAllData();
    },
    async onReady() {

    },
    async onLoad() {
        const option = {
            backgroundColor: '#ffffff',   // 背景色
            // 隐藏 tooltip
            tooltip: {
                show: false
            },
            // 支持拖拽 + 滚轮缩放（不显示滑块）
            dataZoom: [
                {
                    type: 'inside',           // 内置拖拽
                    zoomOnMouseWheel: true,   // 滚轮缩放
                    moveOnMouseMove: true,     // 按住拖拽
                    // start: 0,      // 从第 0% 开始
                    // end: 30
                }
            ],

            // X 轴：日期
            xAxis: {
                type: 'category',
                data: [
                    '2025-01-01', '2025-01-02', '2025-01-03', '2025-01-04', '2025-01-05',
                    '2025-01-06', '2025-01-07'
                ],
                boundaryGap: true,           // 关键：柱子/点不贴边，留出间距
                axisLine: {
                    show: true,
                    lineStyle: { color: '#ddd' }
                },
                axisTick: { show: true },
                axisLabel: {
                    color: '#555',
                    fontSize: 11,
                    rotate: 0,               // 水平显示
                    interval: 0,             // 强制每个标签都显示
                },
                splitLine: { show: false }
            },

            // Y 轴：完全隐藏
            yAxis: {
                type: 'value',
                show: false,
                splitLine: { show: false }
            },

            // 系列：折线 + 线上显示金额
            series: [
                {
                    type: 'line',
                    smooth: true,
                    data: [0, 0, 3901, 4934, 5290, 0, 7320],
                    lineStyle: { color: '#1890ff', width: 3 },
                    itemStyle: { color: '#1890ff' },
                    label: {
                        show: true,
                        position: 'top',
                        color: '#000',
                        fontSize: 12,
                        fontWeight: 'bold',
                        formatter: '¥{c}'
                    }
                }
            ],
            // 网格：加大左右边距，让日期标签不挤
            grid: {
                left: '0',     // 左边距加大
                right: '0',    // 右边距加大
                top: '15%',
                bottom: '10%',
                containLabel: false
            }
        };

        // Taro.nextTick(() => {
        //     setTimeout(() => {
        //         this.$refs.vueref0.refresh(option);
        //     }, 500);
        // });

    },


    watch: {
        // 监听弹窗显示/隐藏，切换底层滚动锁定
        showDatePicker(val) {
            this.isModalOpen = val;
            if (val) {
                // H5 兼容：阻止 body 滚动（不改变 position，避免布局变形）
                if (typeof document !== 'undefined') {
                    document.body.style.overflow = 'hidden';
                }
            } else {
                // H5 兼容：恢复 body 滚动
                if (typeof document !== 'undefined') {
                    document.body.style.overflow = '';
                }
                // 小程序恢复滚动位置
                Taro.pageScrollTo({
                    scrollTop: this.scrollTop,
                    duration: 0
                });
            }
        },
        // 监听年月变化，重新生成日历
        currentYear() {
            this.generateCalendar();
        },
        currentMonth() {
            this.generateCalendar();
        },
        // 监听开始/结束日期变化，更新日历选中状态
        startDate() {
            this.generateCalendar();
            this.updateDateRangeText();
        },
        endDate() {
            this.generateCalendar();
            this.updateDateRangeText();
        }
    },
    methods: {
        // 计算导航栏高度（动态适配不同设备）
        calculateHeaderHeight() {
            Taro.getSystemInfo({
                success: (res) => {
                    const { statusBarHeight, safeArea, screenHeight } = res;
                    this.statusBarHeight = statusBarHeight;
                    // 导航栏高度 = 44px（固定） + statusBarHeight（状态栏高度）
                    // 转换为 rpx：1px = 2rpx（750rpx = 375px 的设计稿）
                    const headerHeightPx = 44 + statusBarHeight;
                    this.headerHeight = headerHeightPx * 2; // 转换为 rpx
                    // 计算底部安全区域高度
                    if (process.env.TARO_ENV === "weapp" && safeArea) {
                        const { bottom } = safeArea;
                        if (screenHeight && bottom) {
                            const bottomSafeHeightPx = screenHeight - bottom;
                            this.bottomSafeHeight = bottomSafeHeightPx * 2; // 转换为 rpx
                        } else {
                            this.bottomSafeHeight = 0;
                        }
                    } else {
                        this.bottomSafeHeight = 0;
                    }
                },
                fail: () => {
                    // 失败时使用默认值
                    this.headerHeight = 88;
                    this.statusBarHeight = 0;
                    this.bottomSafeHeight = 0;
                }
            });
        },
        // 返回按钮处理
        handleBack() {
            Taro.navigateBack({
                fail: () => {
                    // 如果无法返回，则跳转到首页
                    Taro.switchTab({
                        url: '/pages/index/index'
                    });
                }
            });
        },
        preventTouchMove() {
            // 空方法，用于catchtouchmove阻止事件
        },
        openDatePicker() {
            const query = Taro.createSelectorQuery();
            query.selectViewport().scrollOffset();
            query.exec((res) => {
                this.scrollTop = res[0].scrollTop || 0;
                this.showDatePicker = true;
                this.isModalOpen = true;
            });
        },
        // 获取或者刷新统计数据
        async getAllData() {
            this.getToDayStatistData();
            this.getTotalStatistData();
            this.getSalesOrderListData();
            this.getSalesGoodsListData();
        },
        // 获取营业员列表
        async getSaleManData() {
            const params = {
                terminalCode: Taro.getStorageSync("terminalVoItem").terminalCode,
            };
            const res = await request.get(
                "/crm-octm/v1/delivery/findUserByTerminalCode",
                params
            );
            this.salesmanList = [{ userName: '', fullName: '全部营业员' }, ...res];
        },
        // 获取当日统计信息
        async getToDayStatistData() {
            const params = {
                terminalCode: Taro.getStorageSync("terminalVoItem").terminalCode,
                createAccount: this.selectedSalesman.userName ?? '',
            };
            const res = await request.get(
                "/crm-octm/v1/delivery/findTodaySaleStatic",
                params
            );
            // 今日总销售额
            if (res.dealTotalAmount === 0) {
                this.todaySales = 0;
            } else {
                const amount = Number(res.dealTotalAmount || 0);
                this.todaySales = amount.toFixed(2);
            }

        },
        // 获取统计信息
        async getTotalStatistData() {
            const params = {
                terminalCode: Taro.getStorageSync("terminalVoItem").terminalCode,
                createAccount: this.selectedSalesman.userName ?? '',
                startDate: this.startDate + ' 00:00:00',
                endDate: this.endDate + ' 23:59:59',
            };
            const res = await request.get(
                "/crm-octm/v1/delivery/findTotalSaleStatic",
                params
            );
            // 总销
            if (res.dealTotalAmount === 0) {
                this.totalSales = 0;
            } else {
                const amount = Number(res.dealTotalAmount || 0);
                this.totalSales = amount.toFixed(2);
            }
            // 总卖品数量
            this.productCount = res.saleTotalQuantity;
            // 总赠品数量
            this.giftCount = res.giftTotalQuantity;
            // 总订单数
            this.totalOrders = res.dealQuantity;
        },
        // 获取销售统计列表
        async getSalesOrderListData() {
            const params = {
                terminalCode: Taro.getStorageSync("terminalVoItem").terminalCode,
                createAccount: this.selectedSalesman.userName ?? '',
                startDate: this.startDate + ' 00:00:00',
                endDate: this.endDate + ' 23:59:59',
            };
            const res = await request.get(
                "/crm-octm/v1/delivery/findSaleDetals",
                params
            );
            this.salesList = res;
        },
        // 获取商品列表
        async getSalesGoodsListData() {
            const params = {
                terminalCode: Taro.getStorageSync("terminalVoItem").terminalCode,
                createAccount: this.selectedSalesman.userName ?? '',
                startDate: this.startDate + ' 00:00:00',
                endDate: this.endDate + ' 23:59:59',
            };
            const res = await request.get(
                "/crm-octm/v1/delivery/findProductDetailStatics",
                params
            );
            this.goodsList = res;
        },
        // 点击更新于刷新
        refreshData() {
            this.lastUpdateTime = this.formatDate(new Date(), 'HH:mm');
            this.getAllData();
        },
        // 格式化日期：yyyy-MM-dd
        formatDate(date, format = 'yyyy-MM-dd') {
            if (!date) return '';
            if (typeof date === 'string') {
                date = new Date(date.replace(/-/g, '/'));
            }
            if (isNaN(date.getTime())) return '';
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            const hour = String(date.getHours()).padStart(2, '0');
            const minute = String(date.getMinutes()).padStart(2, '0');
            return format
                .replace('yyyy', year)
                .replace('MM', month)
                .replace('dd', day)
                .replace('HH', hour)
                .replace('mm', minute);
        },
        // 生成日历日期数组
        generateCalendar() {
            const days = [];
            const year = this.currentYear;
            const month = this.currentMonth;
            // 当月第一天
            const firstDay = new Date(year, month - 1, 1);
            // 当月最后一天
            const lastDay = new Date(year, month, 0);
            // 当月第一天是星期几（0-6，0是周日）
            const firstDayOfWeek = firstDay.getDay();
            // 当月总天数
            const totalDays = lastDay.getDate();
            // 上个月的占位天数
            const prevMonthDays = firstDayOfWeek;
            const prevMonthLastDay = new Date(year, month - 1, 0).getDate();
            // 填充上个月的占位
            for (let i = 0; i < prevMonthDays; i++) {
                const day = prevMonthLastDay - prevMonthDays + 1 + i;
                days.push({
                    date: day,
                    year: month === 1 ? year - 1 : year,
                    month: month === 1 ? 12 : month - 1,
                    isPast: true,
                    isToday: false,
                    isSelected: false,
                    isStartDate: false,
                    isEndDate: false,
                    isInRange: false,
                    isDisabled: true // 上个月日期禁用
                });
            }
            // 填充当月日期
            const today = this.formatDate(new Date());
            for (let i = 1; i <= totalDays; i++) {
                const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
                const isToday = dateStr === today;
                const isPast = dateStr < this.minDate;
                const isDisabled = isPast || dateStr > this.maxDate;
                const isSelected = dateStr === this.startDate || dateStr === this.endDate;
                const isStartDate = dateStr === this.startDate;
                const isEndDate = dateStr === this.endDate;
                const isInRange = dateStr > this.startDate && dateStr < this.endDate;
                days.push({
                    date: i,
                    year,
                    month,
                    dateStr,
                    isPast,
                    isToday,
                    isSelected,
                    isStartDate,
                    isEndDate,
                    isInRange,
                    isDisabled
                });
            }
            // 下个月的占位天数（补满6行）
            const nextMonthDays = 42 - days.length; // 6*7=42天
            for (let i = 1; i <= nextMonthDays; i++) {
                days.push({
                    date: i,
                    year: month === 12 ? year + 1 : year,
                    month: month === 12 ? 1 : month + 1,
                    isPast: false,
                    isToday: false,
                    isSelected: false,
                    isStartDate: false,
                    isEndDate: false,
                    isInRange: false,
                    isDisabled: true // 下个月日期禁用
                });
            }
            this.calendarDays = days;
        },
        // 上一个月
        prevMonth() {
            if (this.currentMonth === 1) {
                this.currentYear--;
                this.currentMonth = 12;
            } else {
                this.currentMonth--;
            }
        },
        // 下一个月
        nextMonth() {
            if (this.currentMonth === 12) {
                this.currentYear++;
                this.currentMonth = 1;
            } else {
                this.currentMonth++;
            }
        },
        // 点击日期
        handleDateClick(day) {
            if (day.isDisabled) return;
            const dateStr = day.dateStr;
            // 逻辑：先选开始日期，再选结束日期；如果已选结束日期，点击新日期则重置为开始日期
            if (!this.startDate || (this.startDate && this.endDate) || dateStr < this.startDate) {
                // 未选开始日期，或已选范围，或点击日期早于当前开始日期 → 设为新的开始日期
                this.startDate = dateStr;
                this.endDate = '';
                this.selectedQuickDate = -1; // 取消快捷选项选中
            } else if (dateStr >= this.startDate) {
                // 点击日期晚于等于开始日期 → 设为结束日期
                this.endDate = dateStr;
                this.selectedQuickDate = -1; // 取消快捷选项选中
            }
        },
        // 点击快捷时间选项
        handleQuickDateSelect(index) {
            this.selectedQuickDate = index;
            const { startDate, endDate, text } = this.calculateDateRange(index);
            this.startDate = startDate;
            this.endDate = endDate;
            this.dateRangeText = text;
            // 同步日历到开始日期所在月份
            const start = new Date(startDate);
            this.currentYear = start.getFullYear();
            this.currentMonth = start.getMonth() + 1;
        },
        // 计算快捷时间范围
        calculateDateRange(index) {
            const now = new Date();
            const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            let startDate, endDate, text;
            switch (index) {
                case 0: // 今天
                    startDate = this.formatDate(today);
                    endDate = this.formatDate(now);
                    text = '今天';
                    break;
                case 1: // 昨天
                    const yesterday = new Date(today);
                    yesterday.setDate(yesterday.getDate() - 1);
                    startDate = this.formatDate(yesterday);
                    endDate = this.formatDate(yesterday);
                    text = '昨天';
                    break;
                case 2: // 本周
                    const weekStart = new Date(today);
                    const day = weekStart.getDay() || 7; // 周日转7
                    weekStart.setDate(weekStart.getDate() - day + 1);
                    startDate = this.formatDate(weekStart);
                    endDate = this.formatDate(now);
                    text = `${this.formatDate(weekStart)} - 至今`;
                    break;
                case 3: // 上周
                    const lastWeekStart = new Date(today);
                    const lastWeekDay = lastWeekStart.getDay() || 7;
                    lastWeekStart.setDate(lastWeekStart.getDate() - lastWeekDay - 6);
                    const lastWeekEnd = new Date(lastWeekStart);
                    lastWeekEnd.setDate(lastWeekEnd.getDate() + 6);
                    startDate = this.formatDate(lastWeekStart);
                    endDate = this.formatDate(lastWeekEnd);
                    text = `${this.formatDate(lastWeekStart)} - ${this.formatDate(lastWeekEnd)}`;
                    break;
                case 4: // 本月
                    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
                    startDate = this.formatDate(monthStart);
                    endDate = this.formatDate(now);
                    text = `${this.formatDate(monthStart)} - 至今`;
                    break;
                case 5: // 上月
                    const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
                    const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);
                    startDate = this.formatDate(lastMonthStart);
                    endDate = this.formatDate(lastMonthEnd);
                    text = `${this.formatDate(lastMonthStart)} - ${this.formatDate(lastMonthEnd)}`;
                    break;
                case 6: // 近7天
                    const sevenDaysAgo = new Date(now);
                    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
                    startDate = this.formatDate(sevenDaysAgo);
                    endDate = this.formatDate(now);
                    text = `${this.formatDate(sevenDaysAgo)} - 至今`;
                    break;
                case 7: // 近30天
                    const thirtyDaysAgo = new Date(now);
                    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 29);
                    startDate = this.formatDate(thirtyDaysAgo);
                    endDate = this.formatDate(now);
                    text = `${this.formatDate(thirtyDaysAgo)} - 至今`;
                    break;
                default: // 自定义
                    startDate = this.startDate;
                    endDate = this.endDate;
                    text = `${startDate} - ${endDate || '至今'}`;
            }
            return { startDate, endDate, text };
        },
        // 更新日期范围显示文本
        updateDateRangeText() {
            if (this.startDate && this.endDate) {
                if (this.startDate === this.endDate) {
                    this.dateRangeText = this.startDate;
                } else {
                    this.dateRangeText = `${this.startDate} - ${this.endDate}`;
                }
            } else if (this.startDate) {
                this.dateRangeText = `${this.startDate} - 至今`;
            } else {
                this.dateRangeText = '请选择日期范围';
            }
        },
        // 确认日期范围选择
        confirmDateRange() {
            if (!this.startDate) {
                Taro.showToast({ title: '请选择开始日期', icon: 'none' });
                return;
            }
            // 如果只选了开始日期，默认结束日期为今天
            if (!this.endDate) {
                this.endDate = this.maxDate;
                this.updateDateRangeText();
            }
            this.showDatePicker = false;
            this.lastUpdateTime = this.formatDate(new Date(), 'HH:mm');
            // 实际项目中在这里请求接口，传递 this.startDate 和 this.endDate
            console.log('选中的时间范围：', this.startDate, '至', this.endDate);
            this.getAllData();
        },
        // 筛选营业员切换
        handleSalesmanChange(e) {
            this.salesmanIndex = e.detail.value || 0;
            this.selectedSalesman = this.salesmanList[this.salesmanIndex];
            this.getAllData();
        },
        // 标签切换（包含排序逻辑）
        switchTab(index) {
            if (this.activeTab === index) {
                this.sortType = this.sortType === 'asc' ? 'desc' : 'asc';
                this.sortListData();
            } else {
                this.activeTab = index;
                this.sortType = 'desc';
                this.sortListData();
            }
        },
        // 列表排序逻辑
        sortListData() {
            const isAsc = this.sortType === 'asc';
            if (this.activeTab === 0) {
                // 销售明细按日期时间排序
                this.salesList.sort((a, b) => {
                    const dateA = new Date(`${a.dealDate}`);
                    const dateB = new Date(`${b.dealDate}`);
                    return isAsc ? dateA - dateB : dateB - dateA;
                });
            } else {
                // 商品明细按销售额排序
                this.goodsList.sort((a, b) => {
                    const amountA = Number(a.actualTotalAmount || 0);
                    const amountB = Number(b.actualTotalAmount || 0);
                    return isAsc ? amountA - amountB : amountB - amountA;
                });
            }
        },
        // 列表项点击事件
        handleItemClick(item) {
            if (this.activeTab === 0) {
                item.createAccount = this.salesmanList[this.salesmanIndex].createAccount || '';
                Taro.navigateTo({
                    url: `/cps/statistics-form-new/statistic-detail/index?item=${JSON.stringify(item)}`
                });
            }
        }
    }
};
</script>
