<template>
  <div class="index-page">
    <div class="index-page-head">
      <div class="index-page-title">首页</div>
      <div class="base-terminal-info">
        <img :src="baseUrl + '/crm-venus/v1/venus/images/'  + terminalInfo.shopImagePath  + '.id' " alt="">
        <div class="terminal-info-box">
          <div class="terminal-name">{{ terminalInfo.terminalName }}</div>
          <div class="terminal-tabs">
            <span class="terminal-tab-name">{{ terminalUserInfo.fullName }}</span>
            <span class="terminal-tab-company">{{ terminalInfo.orgNameStr }}</span>
          </div>
        </div>
        <div class="float-button" @click="goPage('/views/feedback/index')">
          意见反馈
        </div>
      </div>
      <div class="red-packet-box"  @click="goPage('/views/wallet/index')">
        <div class="red-packet-box_top">红包（元）</div>
        <div class="red-packet-box_bottom">{{ packet }}</div>
      </div>
    </div>

    <div class="center-box">
      <div class="index-page-center">
        <div class="page-center_title">
          <div class="center_title_left">
            <img src="../../assets/images/sxg-index/chart.png">
            <span>扫码统计数量</span>
          </div>
          <div class="page-center_title">
            <div class="center_title_left"></div>
            <div class="center_title_right">
            <span @click="selectTimeDimension('month')"
                  :class="{'checked': timeDimension === 'month'}"
                  class="switch-button_left">月度</span>
              <span @click="selectTimeDimension('year')"
                    :class="{'checked': timeDimension === 'year'}"
                    class="switch-button_right">年度</span>
            </div>
          </div>

        </div>

        <div class="page-center_body">
          <div class="page-center_body_left" v-show="!showSelectPurchaseTypeComponent">
            <canvas type="2d" style="width: 102px;height: 102px;" id="center_body_left_canvas"></canvas>
          </div>
          <div>
            <div class="right-button"  @click="goPage('/views/scan-code-history/list/index')">
              <text style="font-size: 15px">扫码记录</text><i class="icon iconfont bm-right-line"></i></div>
            <div class="page-center_body_right" v-if="scanCodeStatistics.agreeName">
              <p>
                <span class="label">{{ timeDimension === 'year' ? '年度' : '月度' }}扫码</span>
                <span class="value">{{scanCodeStatistics.scanNumber}}</span>
              </p>
              <p>
                <span class="label">{{ timeDimension === 'year' ? '年度' : '月度' }}扫码目标</span>
                <span class="value">{{scanCodeStatistics.salesTarget}}</span>
              </p>
              <p>
                <span class="label">达成率</span>
                <span class="value">{{scanCodeStatistics.reachRate}}%</span>
              </p>
            </div>
            <div v-else class="page-center_body_right">
              暂无包量任务
            </div>
          </div>

        </div>
      </div>
      <div class="line"></div>
    </div>

    <div class="index-page-bottom">
      <div class="index-page-bottom_title">日常工作</div>
      <div class="index-page-bottom_content">
        <div v-for="(i,index) in listMenu" @click="gePage(i.url, i.id)" :key="index">
          <img  class="img" v-if="i.img" :src="i.img" mode="aspectFit" alt="">
          <span>{{ i.name }}</span>
        </div>
      </div>
    </div>
<!--    <layout-top-->
<!--      ref="userLayout"-->
<!--      :is-request="isRequest"-->
<!--      @refresh="handleAppRefresh"-->
<!--    ></layout-top>-->
<!--    <layout-data-part-->
<!--      ref="dataPart"-->
<!--      :is-request="true"-->
<!--      :is-refresh="isRefresh"-->
<!--    ></layout-data-part>-->
<!--    <layout-showcase-list-->
<!--      @goScancode="goScancode"-->
<!--      ref="showcase"-->
<!--    ></layout-showcase-list>-->
    <!-- <bm-modal
      title="提示"
      :visible="isCps"
      :closable="false"
      :maskClosable="false"
      okText="成为渠道分利终端"
      :onCancel="(e) => onModal('two', 0, e)"
      :onOk="() => onModal('two', 1)"
      content="经校验，您的终端信息已录入客户系统，请申请成为分利终端"
    /> -->

    <div class="selectPurchaseType" v-show="showSelectPurchaseTypeComponent" @click="showSelectPurchaseTypeComponent = false">
      <template v-for="(i, index) in purchaseButtons">
        <div class="selectButton" @click.stop="goPageSelectedGoods(i.url, i.orderType)" v-if="i.terminalTypes.includes(terminalInfo.terminalType)" :key="index">
          {{ i.title }}
        </div>
      </template>

    </div>
    <div class="selectPurchaseType" v-show="showReturnProductTypeComponent" @click="showReturnProductTypeComponent = false">
      <template v-for="(i, index) in returnProductButtons">
        <div class="selectButton" @click.stop="goPageSelectedReturnGoods(i.url, i.orderType)" v-if="i.terminalTypes.includes(terminalInfo.terminalType)" :key="index">
          {{ i.title }}
        </div>
      </template>
    </div>


    <bm-modal
      title="提示"
      :height="100"
      :visible="isLogin"
      :closable="false"
      :is-cancel-text="false"
      :mask-closable="false"
      :on-ok="() => onModal('three', 1)"
      content="不存在可用终端，请退出登陆"
    />

    <bm-popup
      :visible="needAuthorization"
      height="190px"
      :showClose="false"
    >
      <view class="auth-content">
        <view class="welcome-text">
          <view class="title">亲爱的用户，为了更好的保护你的隐私，
            也为了您在使用小程序时有更好的体验，请阅读以下协议，
            并同意我们获取您的相关信息。
          </view>
        </view>
        <view class="auth-text">
          <span class="text1"> 同意隐私协议 </span>
          <span class="text2" @tap="goPage"> 《用户隐私协议》 </span>
        </view>
        <button
          id="agree-btn"
          class="auth-button"
          open-type="agreePrivacyAuthorization"
          @tap="handleAgree"
          bind:agreeprivacyauthorization="handleAgree"
          @agreeprivacyauthorization="handleAgree"
          type="primary"
          lang="zh_CN"
        >
          同意并继续
        </button>
      </view>
    </bm-popup>

    <!-- 扫码二次验证 输入二维码弹窗 -->
    <bm-modal
      :visible="verifyCode"
      :height="260"
      :closable="false"
      :mask-closable="false"
      ok-text="确认提交"
      :is-cancel-text="false"
      :on-ok="handleSubmit"
      title="扫码验证"
    >
      <view class="verify-code">
        <view class="form-item-control-flex">
          <input
            class="control"
            placeholder="请输入验证码"
            :value="code"
            @input="(event) => handleChange(event)"
          />
        </view>
        <view class="form-remarks">
          当出现此弹窗时，我们需要对扫码商品的二维码进行校验，
          请输入商品二维码下方的验证码，以参加后续抽奖。
        </view>
      </view>
    </bm-modal>
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { login, agreement, resources, scan, wallet, home } from "@/api";
import {
  getSignature,
  checkTerminal,
  isEmpty,
  getBaseUrl,
  getUrlPrames,
  getScanLocation,
  startScan,
  getWxCode,
  getPrivacySetting,
  scanSecondVerify
} from "@/utils/common";
import { appCloseWindow } from "@/utils/app-native";
import "./index.scss";
import "@/utils/xback";
import { mapState } from "vuex";

export default {
  name: "Index",
  components: {
    // "layout-top": layoutTop,
    // "layout-data-part": layoutDataPart,
    // "layout-showcase-list": layoutShowcaseList,
  },
  computed: mapState({
    continueUnpacking: (state) => state.app.continueUnpacking,
  }),

  data() {
    return {
      isLogin: false,
      isCps: false,
      signOut: false,
      isRequest: false,
      isRefresh: false,

      terminalUserInfo: {}, // 终端用户信息
      terminalInfo: {}, // 终端信息
      timeDimension: 'month', // 时间维度选择
      scanCodeStatistics: {
        reachRate: 0,  // 扫码目标
        salesTarget: 0, // 扫码达成率
        scanNumber: 0, // 扫码数量
      }, // 扫码统计数据
      listMenu: [
        {
          name: '商品要货',
          id: 10,
          img: require('../../assets/images/sxg-index/list-icon10.png')
        },
        {
          name: '商品入库',
          url: '/views/scan-code-warehousing/list/index',
          img: require('../../assets/images/sxg-index/list-icon1.png'),
          id: 1,
        },{
          name: '商品销售',
          url: '/views/scan-code-outbound-store/list/index',
          img: require('../../assets/images/sxg-index/list-icon2.png'),
          id: 2,
        },
        {
          name: '发货单',
          url: '/views/warehousing-entry/list/index',
          img: require('../../assets/images/sxg-index/list-icon9.png'),
          id: 9,
        },
        {
          name: '库存查看',
          url: '/views/inventory/index',
          img: require('../../assets/images/sxg-index/list-icon9.png'),
          id: 9,
        },{
          name: '协议管理',
          url: '/views/agreement/index',
          img: require('../../assets/images/sxg-index/list-icon3.png'),
          id: 3,
        },{
          name: '陈列管理',
          url: '/views/goodsdisplay/index',
          img: require('../../assets/images/sxg-index/list-icon4.png'),
          id: 4,
        },{
          name: '签收任务',
          url: '/views/resources/index',
          img: require('../../assets/images/sxg-index/list-icon5.png'),
          id: 5,
        },{
          name: '实物兑奖',
          url: '/views/redeem-prizes/record-list/index',
          img: require('../../assets/images/sxg-index/list-icon8.png'),
          id: 8,
        },{
          name: '商品退货',
          url: '/views/sales-return/list/index',
          img: require('../../assets/images/sxg-index/list-icon6.png'),
          id: 6
        },{
          name: '商品调拨',
          url: '/views/productAllot/list/index',
          img: require('../../assets/images/sxg-index/list-icon7.png'),
          id: 7,
        },{
          name: '库存调整',
          url: '/cps/inventory-adjustment/index',
          img: require('../../assets/images/sxg-index/list-icon12.png'),
          id: 11,
        },
        {
          name: '积分核销',
          url: '/cps/points-redemption/index',
          img: require('../../assets/images/sxg-index/list-icon13.png'),
          id: 12,
        },{
          name: '积分列表',
          url: '/cps/points-redemption/list/index',
          img: require('../../assets/images/sxg-index/list-icon13.png'),
          id: 13,
        },{
          name: '销售报表',
          url: '/cps/statistics-form/delivery-store/index',
          img: require('../../assets/images/sxg-index/list-icon14.png'),
          id: 14,
        },{
          name: '会员报表',
          url: '/cps/statistics-form/member/index',
          img: require('../../assets/images/sxg-index/list-icon14.png'),
          id: 15,
        },{
          name: '近效期报表',
          url: '/cps/statistics-form/near-expiry/index',
          img: require('../../assets/images/sxg-index/list-icon14.png'),
          id: 16,
        },
        {
          name: '卡券核销',
          url: '/cps/voucher-redemption/coupon-list/index',
          img: require('../../assets/images/sxg-index/list-icon16.png'),
          id: 13,
        },
        {
          name: '客情订单',
          url: '/cps/gift-order/list/index',
          img: require('../../assets/images/sxg-index/list-icon15.png'),
          id: 14,
        },
        {
          name: '销售报表新',
          url: '/cps/statistics-form-new/index',
          img: require('../../assets/images/sxg-index/list-icon14.png'),
          id: 13,
        },
        {
          name: '会员查询新',
          url: '/cps/member-inquiry-new/index',
          img: require('../../assets/images/sxg-index/list-icon14.png'),
          id: 13,
        },{
          name: '库存盘点',
          url: '/cps/stock-taking/list/index',
          img: require('../../assets/images/sxg-index/list-icon17.png'),
          id: 13,
        },
      ],
      packet: 0,

      // 获取扫码定位
      selfLocation: {
        // 添加自己的定位点
        latitude: 0,
        longitude: 0,
      },

      needAuthorization: false,

      // 进货类型
      showSelectPurchaseTypeComponent: false, // 显隐 选择购买类型 组件
      purchaseButtons: [
        {
          title: "向经销商请货",
          orderType: '1',// 订单类型 前端定义 拿来做判断 后端不需要
          terminalTypes: ['1'],
          url: "/cps/supplier/index"
        },{
          title: "赠品要货",
          orderType: "free", // 订单类型  后端定义
          terminalTypes: ['1', '3'],
          url: "/cps/select-goods/index"
        },{
          title: "商品要货",
          orderType: "standard", // 订单类型  后端定义
          terminalTypes: ['3'],
          url: "/cps/sales-form/index"
        },
      ],

      // 退货
      showReturnProductTypeComponent: false, // 显隐 选择退货类型组件
      returnProductButtons: [
        {
          title: "向经销商退货",
          orderType: 1,
          terminalTypes: ['1'],
          url: '/views/sales-return/list/index'
        },
        {
          title: "向寿仙谷退货",
          orderType: 2,
          terminalTypes: ['1', '3'],
          url: '/views/sales-return/list/index'
        },
      ],

      // 码信息
      barCode: '',
      // 二次验证码 弹窗
      verifyCode: false,
      // 二次验证  验证码
      code: "",
      baseUrl: getBaseUrl()
    };
  },
  created() {
    if (process.env.TARO_ENV === "h5") {
      window.history.pushState(
        {
          title: "title",
          url: "#",
          idx: 0,
        },
        "title",
        "#"
      );
      // XBack.listen(this.onBack);
    }
    this.setTerminals();
  },
  destroyed() {
    // XBack.removeListen(this.onBack)
  },
  mounted() {
    if (process.env.TARO_ENV === "h5") {
      Taro.getStorageSync("userInfo") && getSignature();
    }
    this.handleNewAuth()
    // 如果不需要授权则可以直接获取位置信息
    // 否则需要获取到授权信息后才能 拉取位置信息
    if (!this.needAuthorization) {
      this.handleGetLocation();
    }

  },
  onLoad(res) {
    const { q } = res;
    if (q) {
      const params = getUrlPrames({ url: decodeURIComponent(q) });
      const { code } = params;
      if (code) {
        Taro.setStorageSync("scanCode", code);
      }
    }
  },
  onShow(res) {
    this.showSelectPurchaseTypeComponent = false
    this.showReturnProductTypeComponent = false
    this.terminalUserInfo = Taro.getStorageSync("terminalUserInfo")
    this.terminalInfo = Taro.getStorageSync("terminalVoItem")
    this.getRedPacket()
    this.getAgreement();
    this.$store.commit("setIndexSummaryData");

    if (this.continueUnpacking) {
      this.goScancode();
      this.$store.commit("continueUnpacking", false);
    }
    this.getSummaryData();

  },
  onHide(res) {
    // console.log("onHide监听页面隐藏", res);
  },
  onReady() {
    // console.log("onReady监听页面初次渲染完成");
    Taro.eventCenter.trigger("onPageReady");
    // this.fillCircle(100, 100, 50, 0, 2 * Math.PI, false)
  },
  onPullDownRefresh() {
    const _this = this;
    // console.log(">>>onPullDownRefresh");
    Taro.startPullDownRefresh({
      complete(res) {
        // console.log(">>>res", res);
        // _this.setTerminals();
        // Taro.stopPullDownRefresh();
      },
    });
  },
  methods: {

    /**
     * 跳转页面 - 商品进货
     * @param url 跳转页面
     * @param orderType 采购类型
     */
    goPageSelectedGoods(url, orderType) {
      Taro.navigateTo({url: url + '?orderType=' + orderType})
    },

    /**
     * 跳转页面 - 商品退货
     * @param url
     * @param orderType
     */
    goPageSelectedReturnGoods(url, orderType) {
      Taro.navigateTo({url: url + '?sourceType=' + orderType})
    },

    /**
     * 跳转页面
     * @param url 跳转路径
     * @param id 第几个菜单
     */
    gePage(url, id) {
      if(id === 10) {
        this.showSelectPurchaseTypeComponent = true
      } else if(id === 6) {
        this.showReturnProductTypeComponent = true
      } else if(id === 12) {
        this.goScancode('pointsRedemption')
      } else {
        Taro.navigateTo({url})
      }

    },

    /**
     * 选择时间维度
     * @param dimension
     */
    selectTimeDimension(dimension) {
      this.timeDimension = dimension
      this.getSummaryData()
    },

    /**
     * 获取红包
     * @returns {Promise<void>}
     */
    async getRedPacket() {
      const res = await request.get("/crm-cps-mobile/v1/redPacket/statistics/getAll")
      this.packet = res.balance
    },

    /**
     * 获取扫码汇总数据
     * @returns {Promise<void>}
     */
    async getSummaryData() {
      const res = await request.get("/crm-cps-mobile/v1/mobile/scanCodeRecordReport/findScanTargetAndReach", {dateType: this.timeDimension});//获取收益
      this.scanCodeStatistics = res[0]
      this.fillCircle((res[0].scanNumber / res[0].salesTarget).toFixed(2))

    },

    /**
     * 绘制圆
     */
    fillCircle(value) {
      const query = wx.createSelectorQuery();
      query.select('#center_body_left_canvas')
        .fields({node: true, size: true})
        .exec((res) => {
          const canvas = res[0].node
          const ctx = canvas.getContext('2d');
          canvas.requestAnimationFrame(()=>{
            console.log('canvas', canvas)
          })
          const dpr = wx.getSystemInfoSync().pixelRatio
          canvas.width = res[0].width * dpr
          canvas.height = res[0].height * dpr
          ctx.scale(dpr, dpr);
          // 大小值的计算
          var circle_r = 102 / 2; //画布的一半，用来找中心点和半径
          var startDegree = 0; //从什么角度开始
          var percent = 360 * ((50) / (100)); //计算结果
          //定义起始点
          ctx.translate(circle_r, circle_r);
          //灰色圆弧
          ctx.beginPath();

          var grd = ctx.createLinearGradient(55, 0, 0,102);
          grd.addColorStop(0, '#f5a900');
          // grd.addColorStop(1, '#000');
          // grd.addColorStop(2, '#ccc');
          ctx.strokeStyle=grd;
          ctx.lineWidth= 10;
          ctx.arc(0, 0, 45, 0,  2 * Math.PI, true);
          ctx.stroke();
          ctx.closePath();
          //有色彩的圆弧
          ctx.beginPath();
          ctx.strokeStyle='#e84713';
          ctx.lineWidth= 10;
          ctx.arc(0, 0, 45, 1.5 * Math.PI, (1.5 * Math.PI) + value * (2 * Math.PI) , false);
          ctx.stroke();
          ctx.closePath();
        })

    },

    onBack() {
      appCloseWindow();
    },

    async setTerminals() {
      this.$store.dispatch("dict/getDicts");
      // 清除当前终端信息
      // this.$store.commit("clearTerminalVoItem");
      // 校验终端信息是否存在cps
      const regRes = await checkTerminal();
      if (!regRes) {
        this.isCps = true;
      } else {
        const _regRes = regRes.filter((v) => v.enableStatus !== "003"); // 赛选出可用终端
        if (isEmpty(_regRes)) {
          this.isLogin = true;
        } else {
          this.isRequest = true;
          // 设置渠道分利终端
          Taro.setStorageSync("userInfo", {
            ...this.$store.state.userInfo,
            terminalVoList: _regRes,
          });
        }
      }
    },

    async onModal(type, i, e) {
      if (type === "one") {
        if (i) {
          this.outLogin();
        } else {
          this.visible = false;
        }
      }
      if (type === "two") {
        if (i) {
          // 请申请成为分利终端
          const res = await request.post(
            `${login.REGISTER_SIGNUP_LOGIN}?phone=${this.$store.state.userInfo?.userPhone}`
          );
          if (res) {
            Taro.showModal({
              title: "提醒",
              content: "你已成功提交申请，请等待审核通过。即将返回登陆页面",
              showCancel: false,
              confirmText: "返回登陆页",
              success: (res) => {
                if (res.confirm) {
                  this.outLogin;
                }
              },
            });
          }
        } else {
          this.isCps = false;
          if (e === "cancel") {
            this.outLogin();
          }
        }
      }
      if (type === "three") {
        this.outLogin();
      }
    },

    async outLogin() {
      const res = await request.post(login.LOGIN_OUT);
      if (res) {
        this.visible = false;
        this.isCps = false;
        this.$store.commit("outLogin");
        Taro.reLaunch({
          url: "/pages/login/index",
        });
      }
    },

    async getAgreement() {
      const res = await request.get(agreement.AGGREEMENT_AWAIT);
      const waitResourcesNum = await request.get(resources.RESOURCES_LIST, {
        queryFlag: "H5",
        signTaskStatus: 0,
        enableStatus: "009",
      }); //待签收资源
      this.$store.commit("setAgreements", {
        resourNum:
          waitResourcesNum && waitResourcesNum !== true
            ? waitResourcesNum.total
            : 0,
        badgeNum: res && res !== true ? res.total : 0,
      });
    },

    onCancelOut() {
      this.signOut = false;
    },

    onOkOut() {
      this.signOut = false;
      Taro.navigateBack({ delta: 3 });
    },

    // 获取位置信息
    async handleGetLocation() {
      const user = Taro.getStorageSync("userInfo");
      const jwt = Taro.getStorageSync("userJwt");
      if (isEmpty(user) || !jwt) {
        return;
      }
      // this.selfLocation = await getScanLocation();
      // 自动扫码
      this.handleAutoScan();
    },

    /**
     * 扫码
     * @param type 业务类型
     */
    goScancode(type) {

      Taro.scanCode({
        success: async (e) => {
          console.log(e);
          let barCode = e.result;

          // 积分核销
          if(type === "pointsRedemption") {
            this.goWriteOffPage(barCode);
          } else {
            await this.scanCodeAfter(barCode);
          }

        },
      });
    },

    /**
     * 跳转积分页面
     * @param barCode
     */
    goWriteOffPage(barCode) {
      Taro.navigateTo({
        url: "/cps/points-redemption/index?barCode=" + barCode,
      });
    },

    /**
     * 扫码后处理
     * @param barCode
     * @returns {Promise<void>}
     */
    async scanCodeAfter(barCode) {
      const _this = this;
      // 如果是带链接的码儿 解析一下参数
      if (barCode.includes("https://crm3-cps-terminal.biz-united.com.cn")) {
        const params = getUrlPrames({ url: e.result });
        const { code } = params;
        barCode = code;
      }
      _this.barCode = barCode
      const verify = await scanSecondVerify();
      // 验证 是否需要输入二维码验证码信息verify = true 的时候才需要
      if (verify) {
        this.verifyCode = true;
      } else {
        if (_this.barCode) {
          await startScan({
            barCode: _this.barCode,
            location: _this.selfLocation
          });
          _this.$store.commit("continueUnpacking", false);
        }
      }

    },

    // 自动扫码 如果未登录，检测到有存储的code
    handleAutoScan() {
      // 自动扫码
      const scanCode = Taro.getStorageSync("scanCode");
      if (scanCode) {
        Taro.hideLoading()
        Taro.showToast({
          title: "检测到有扫码信息，即将自动前往完成扫码",
          icon: "none",
          duration: 3000,
        });
        const timer = setTimeout(() => {
          startScan({ barCode: scanCode, location: this.selfLocation });
          clearTimeout(timer);
        }, 2000);
      }
    },

    // 切换后刷新数据
    handleAppRefresh() {
      this.$refs.dataPart.getScanData()
      Taro.showLoading({
        title: "更新终端信息...",
        mask: true,
      });
      getWxCode()
        .then((code) => {
          if (code) {
            return request.form(
              login.LOGIN_PHONE,
              {
                checkCode: code,
                type: 7,
              },
              {},
              "terminal"
            );
          }
        })
        .then((res) => {
          if (res) {
            const { jwt: loginUserToken, identityType } = res;
            Taro.setStorageSync("userJwt", loginUserToken);
            Taro.setStorageSync("userType", identityType);
            Taro.setStorageSync("userInfo", res)
            return Promise.all([
              request.get(login.GET_TERMINAL_LIST, {
                userName: res.account,
                shareBenefits: true
              }),
              Promise.resolve(res),
            ]);
          }
        })
        .then(([terminalList, res]) => {
          if (terminalList) {
            Taro.setStorageSync(
              "terminalList",
              terminalList.terminalList || []
            );
          }
          this.$store.commit("login", { ...res});
          // 通知子组件 更新数据
          this.getAgreement()
          this.$store.commit("setIndexSummaryData");
          this.$refs.dataPart.getSummaryData();
          this.$refs.userLayout.updateUserInfo(res.participatorName);

        })
        .catch((e) => {
          Taro.hideLoading()
          Taro.showToast({
            title: "更新终端信息失败!",
            icon: "none",
            duration: 3000,
          });
        })
        .finally(() => {
          Taro.hideLoading();
        });
    },

    // 跳转页面
    goPage(url) {
      Taro.navigateTo({
        url,
      });
    },

    //同意按钮逻辑
    handleAgree(e) {
      this.needAuthorization = false
      // 同意授权后 才能获取到位置信息
      this.handleGetLocation();
      // this.resolvePrivacyAuthorization({ buttonId: "agree-btn", event: "agree" });
    },

    // 新版本需要授权
    async handleNewAuth() {
      const res = await getPrivacySetting()
      this.needAuthorization = res.needAuthorization;
    },

    // 验证二次验证
    handleSubmit() {
      if (!this.code.length) {
        Taro.showToast({
          title: "验证码不能为空",
          icon: "none",
        });
        return;
      }
      startScan({
        authCode: this.code,
        barCode: this.barCode,
        location: this.selfLocation,
      });
    },

    // 输入事件
    handleChange(event) {
      this.code = event.target ? event.target.value : event;
    },
  },
};
</script>
