<template>
    <bm-layout title="会员查询" :header="true">
        <!-- 固定展示区域 -->
        <view class="stats-section">
            <view class="stats-header">
                <text class="staff-title">所在门店</text>
                <text class="staff-value">{{ terminalName }}</text>
            </view>
            <view class="stats-header">
                <text class="staff-title">时间范围</text>
                <view class="date-range" @tap="openDatePicker">
                    <text>{{ dateRangeText }}</text>
                    <image style="width: 20px;height: 20px;margin-left: 4px;"
                        src="../../assets/images/arrow-down-1.png" />
                </view>
            </view>
            <view class="stats-cards">
                <view class="stat-card">
                    <text class="stat-label">会员总数</text>
                    <text class="stat-value">{{ totalMemberCount }}</text>
                </view>
                <view class="stat-card">
                    <text class="stat-label">新增会员数</text>
                    <text class="stat-value">{{ terminalMemberInfo.newMemberCount }}</text>
                </view>
                <view class="stat-card">
                    <text class="stat-label">下单会员数</text>
                    <text class="stat-value">{{ terminalMemberInfo.orderMemberCount }}</text>
                </view>
            </view>
        </view>
        <!-- 搜索框 -->
        <view class="search-bar">
            <input class="search-input" placeholder="请输入会员手机号码" v-model="searchValue" />
            <button class="search-button" @tap="handleSearch">搜索</button>
            <button class="search-button" @tap="handleResetSearch">重置</button>
        </view>
        <!-- 会员列表 -->
        <view class="member-list" v-if="searchResultList.length > 0">
            <view class="member-card" v-for="(item, index) in searchResultList" :key="index"
                @click="clickToMemberDetail(item)">
                <!-- 头部：包含名称、电话、建档时间 + 右侧箭头图标 -->
                <view class="member-header">
                    <view class="header-left">
                        <text class="member-name">{{ `${item.memberName} ${item.memberPhone}` }}</text>
                        <text class="confirm-time">{{ item.createTime }} 建档</text>
                    </view>
                    <image class="arrow-icon" src="../../assets/images/arrow_right.png" mode="widthFix" />
                </view>
                <!-- 详情区域（保持原结构不变） -->
                <view class="member-details">
                    <view class="detail-row">
                        <text class="detail-label">可用积分余额：</text>
                        <text class="detail-value">{{ item.availablePoints }}积分</text>
                    </view>
                    <view class="detail-row">
                        <text class="detail-label">流水积分余额：</text>
                        <text class="detail-value">{{ item.frozePoints }}积分</text>
                    </view>
                    <view class="detail-row">
                        <text class="detail-label">累计消费次数：</text>
                        <text class="detail-value">{{ item.totalConsumeNum || 0 }}次</text>
                    </view>
                    <view class="detail-row">
                        <text class="detail-label">累计消费金额：</text>
                        <text class="detail-value">{{ item.totalConsumeAmt || 0 }}</text>
                    </view>
                    <view class="detail-row">
                        <text class="detail-label">最近消费时间：</text>
                        <text class="detail-value">{{ item.lastConsumeTime || '-' }}</text>
                    </view>
                    <view class="detail-row">
                        <text class="detail-label">最近消费金额：</text>
                        <text class="detail-value">{{ item.lastConsumeAmt || 0 }}</text>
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
                            <image src="../../assets/images/arrow_right.png" style="width: 48rpx;" mode="widthFix" />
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
    </bm-layout>
</template>

<script>
import Taro from '@tarojs/taro';
import './index.scss';  // 导入外部 CSS 文件
import { url } from 'inspector';
import request from "../../utils/request";
import { getBaseUrlCrm } from "util/config"

export default {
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
            searchValue: '',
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
            searchResultList: [],
            terminalMemberInfo: {},
            totalMemberCount: 0,
            terminalName: '',
        };
    },
    mounted() {
        this.generateCalendar();
    },
    onReady() {
        this.getMemberStatistics();
    },
    watch: {
        // 监听弹窗显示/隐藏，切换底层滚动锁定
        showDatePicker(val) {
            this.isModalOpen = val;
            if (val) {
                if (typeof document !== 'undefined') {
                    document.body.style.overflow = 'hidden';
                }
            } else {
                if (typeof document !== 'undefined') {
                    document.body.style.overflow = '';
                }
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
        handleSearch() {
            this.searchMember();
        },
        handleResetSearch() {
            this.searchValue = '';
            this.searchMember();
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
            // 实际项目中在这里请求接口，传递 this.startDate 和 this.endDate
            console.log('选中的时间范围：', this.startDate, '至', this.endDate);
            this.getMemberStatistics();
        },
        // 跳转会员详情
        clickToMemberDetail(item) {
            Taro.navigateTo({
                url: `/cps/member-inquiry-new/member-detail/index?memberInfo=${JSON.stringify(item)}`
            });
        },
        // 获取会员信息
        async getMemberStatistics() {
            const params = {
                "terminalCode": Taro.getStorageSync("terminalVoItem").terminalCode,
                startDate: this.startDate + ' 00:00:00',
                endDate: this.endDate + ' 23:59:59',
                orderTimeStr: "custom",
            }
            Taro.showLoading({ title: '加载中...' })
            const res = await request.post("/crm-octm/v1/api/mall/member/app/getReport", params)
            this.terminalMemberInfo = res.terminalMemberInfo || {}
            this.terminalName = res.terminalName
            this.totalMemberCount = res.totalMemberCount || 0
            Taro.hideLoading()
        },
        // 根据手机号查询会员信息
        async searchMember() {
            const params = {
                terminalCode: Taro.getStorageSync("terminalVoItem").terminalCode,
                memberPhone: this.searchValue,
            }
            Taro.showLoading({ title: '加载中...' })
            const res = await request.get(getBaseUrlCrm() + "/crm-mall-order/v1/api/mall/member/report/getMemberInfo", params)
            this.searchResultList = res ? [{ ...res }] : [];
            Taro.hideLoading()
        }

    }
};
</script>
