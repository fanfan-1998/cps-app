<!--
 * @Author: kasuie
 * @Date: 2022-10-09 09:35:02
 * @LastEditors: kasuie
 * @LastEditTime: 2022-10-15 19:11:02
 * @Description:
-->
<template>
  <div class="overtime-approval">
    <!-- 申请人信息 -->
    <div class="v-approval-item">
      <p>申请人信息</p>
      <div class="v-approval-content">
        <p><span>申请人：</span>{{ userInfo && userInfo.userName }}</p>
        <p><span>所在组织：</span>{{ userInfo && userInfo.orgName }}</p>
        <p><span>职位：</span>{{ userInfo && userInfo.positionName }}</p>
        <p><span>申请时间：</span>{{ getNow() }}</p>
      </div>
    </div>
    <div class="v-approval-item">
      <p>申请信息</p>
      <div class="v-approval-form">
        <p>
          <span>开始日期：</span>
          <picker
            mode="date"
            @change="timeChange($event, 1)"
          >
            {{ formValue.beginTime || ""
            }}<AtIcon
              value="calendar"
              size="30"
              color="#9F9F9F"
            />
          </picker>
        </p>
        <p>
          <span>结束日期：</span>
          <picker
            mode="date"
            @change="timeChange($event, 2)"
          >
            {{ formValue.endTime || ""
            }}<AtIcon
              value="calendar"
              size="30"
              color="#9F9F9F"
            />
          </picker>
        </p>
        <p v-show="formValue.beginTime != null && formValue.endTime != null">
          <span>{{ formValue.beginTime }}</span>
          <picker
            mode="selector"
            :range="exArr"
            :end="end"
            :value="formValue.startTimeEx"
            @change="exChange($event, 1)"
          >
            {{ exArr[formValue.startTimeEx]
            }}<AtIcon
              value="chevron-down"
              size="30"
              color="#9F9F9F"
            />
          </picker>
        </p>
        <p
          v-show="
            formValue.beginTime != null &&
              formValue.endTime != null &&
              formValue.beginTime != formValue.endTime
          "
        >
          <span>{{ formValue.endTime }}</span>
          <picker
            mode="selector"
            :range="exArr"
            :start="start"
            :value="formValue.endTimeEx"
            @change="exChange($event, 2)"
          >
            {{ exArr[formValue.endTimeEx]
            }}<AtIcon
              value="chevron-down"
              size="30"
              color="#9F9F9F"
            />
          </picker>
        </p>
        <p />
        <p><span>申请时长（天）：</span>{{ formValue.day || "" }}</p>
        <p>
          <span>申请原因：</span>
          <AtTextarea
            :value="formValue.applyReason"
            :on-change="textareaChange"
            :max-length="100"
            placeholder="请填写申请原因"
          />
        </p>
      </div>
    </div>
    <!-- 操作 -->
    <div class="v-approval-submit">
      <AtButton
        circle
        type="primary"
        :on-click="submit"
      >
        提 交
      </AtButton>
    </div>
    <AtMessage />
    <AtToast
      :is-opened="isOpenedToast"
      :on-close="() => (isOpenedToapplyReasonast = false)"
      :text="toastText"
      :has-mask="true"
    />
    <NewApproval
      :show="isShow"
      :form-data="formValue"
      business-code="CRM20201128000000130"
      @onClose="eventClose"
      @onSubmit="getApproval"
    />
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { form } from "@/api";
import moment from "moment";
import { mapState } from "vuex";
import { Picker } from "@tarojs/components";
import {
  AtMessage,
  AtButton,
  AtForm,
  AtIcon,
  AtTextarea,
  AtToast,
} from "taro-ui-vue";
import "./index.scss";
import NewApproval from "@/components/new-approval/index";
export default {
  components: {
    AtMessage,
    AtForm,
    Picker,
    AtIcon,
    AtTextarea,
    AtButton,
    NewApproval,
    AtToast,
  },
  data() {
    return {
      isShow: false,
      remark: "",
      formValue: {
        beginTime: null,
        endTime: null,
        startTimeEx: 0,
        endTimeEx: 0,
        day: null,
        applyReason: "",
      },
      exArr: ["全天", "上午", "下午"],
      exArrMap: ["all_day", "afternoon", "forenoon"],
      isOpenedToast: false,
      toastText: "",
      start: null,
      end: null,
    };
  },
  computed: {
    ...mapState(["userInfo"]),
  },
  methods: {
    /**
     * 获取流程数据
     */
    getApproval(v) {
      let params = {
        beginTime: this.formValue.beginTime,
        endTime: this.formValue.endTime,
        applyReason: this.formValue.applyReason,
        timeList:
          this.formValue.beginTime == this.formValue.endTime
            ? [
                {
                  itemTime: this.formValue.beginTime,
                  timeType: this.exArrMap[this.formValue.startTimeEx],
                },
              ]
            : [
                {
                  itemTime: this.formValue.beginTime,
                  timeType: this.exArrMap[this.formValue.startTimeEx],
                },
                {
                  itemTime: this.formValue.endTime,
                  timeType: this.exArrMap[this.formValue.endTimeEx],
                },
              ],
        applyDuration: this.formValue.day,
        competenceCode: "CRM20201128000000130",
      };
      request
        .post(form.JIA_BAN, {
          ...params,
          // timeInfoList:
          //   this.formValue.beginTime == this.formValue.endTime
          //     ? [this.formValue.timeInfoList[0]]
          //     : this.formValue.timeInfoList,
          processBusiness: { ...v },
        })
        .then((res) => {
          if (res) {
            Taro.atMessage({
              message: "操作成功！",
              type: "success",
            });
            Taro.redirectTo({
              url: `pages/index/index`,
            });
          }
        });
    },
    /**
     * 流程关闭事件
     */
    eventClose() {
      this.isShow = false;
    },
    /**
     * @description: 提交事件
     */
    submit() {
      if (this.formValue.day > 0) {
        const start = this.toTimeStamp(this.formValue.beginTime);
        const end = this.toTimeStamp(this.formValue.endTime);
        if (end >= start) {
          this.isShow = true;
        } else {
          return Taro.atMessage({
            message: "结束时间需大于等于开始时间",
            type: "error",
          });
        }
      } else {
        return Taro.atMessage({
          message: "申请时长需大于0",
          type: "error",
        });
      }
    },
    /**
     * @description: 数据框值变化事件
     * @param {*} val 数据框的值
     */
    textareaChange(val) {
      this.formValue.applyReason = val;
    },
    /**
     * @description: 开始结束日期变化事件
     * @param {*} detail 获取得到的事件参数
     * @param {*} type type为1为开始日期变化，type为2是结束日期变化
     */
    timeChange({ detail }, type) {
      if (type == 1) {
        this.start = detail.value;
        this.formValue.beginTime = detail.value;
      } else if (type == 2) {
        this.end = detail.value;
        this.formValue.endTime = detail.value;
      }
      if (
        this.formValue.beginTime &&
        this.formValue.endTime &&
        this.formValue.beginTime != this.formValue.endTime
      ) {
        const start = this.toTimeStamp(this.formValue.beginTime);
        const end = this.toTimeStamp(this.formValue.endTime);
        if (end >= start) {
          this.formValue.day = this.dayChange();
        } else {
          this.toastText = "结束时间需大于等于开始时间！";
          this.isOpenedToast = true;
        }
      } else {
        this.formValue.day = this.dayChange();
      }
    },
    /**
     * @description: 开始结束日期时间段的变化事件
     * @param {*} detail 获取得到的事件参数
     * @param {*} type type为1为开始日期时间段变化，type为2是结束日期时间段变化
     */
    exChange({ detail }, type) {
      if (type == 1) {
        this.formValue.startTimeEx = detail.value;
      } else if (type == 2) {
        this.formValue.endTimeEx = detail.value;
      }
      this.formValue.day = this.dayChange();
    },
    /**
     * @description: 计算天数的事件
     */
    dayChange() {
      let day = "";
      if (
        this.formValue.beginTime != null &&
        this.formValue.endTime != null &&
        this.formValue.beginTime != this.formValue.endTime
      ) {
        const start_timeStamp = this.toTimeStamp(this.formValue.beginTime);
        const end_timeStamp = this.toTimeStamp(this.formValue.endTime);
        day = (end_timeStamp - start_timeStamp) / (24 * 60 * 60 * 1000);
        if (this.formValue.startTimeEx == 0 && this.formValue.endTimeEx == 0) {
          ++day;
        } else if (
          this.formValue.startTimeEx == 0 ||
          this.formValue.endTimeEx == 0
        ) {
          day = day + 0.5;
        }
      } else {
        if (this.formValue.startTimeEx == 0) {
          day = 1;
        } else {
          day = 0.5;
        }
      }
      return day;
    },
    toTimeStamp(dateString) {
      return new Date(dateString) - 0;
    },
    getNow() {
      return moment().format("YYYY-MM-DD HH:mm:ss");
    },
  },
};
</script>
