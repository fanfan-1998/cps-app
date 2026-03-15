<template>
  <div class="wrap">
    <div class="chart">
      <div class="chart-button-box">
        <view :class="{checked: timeUnit === 'month'}" @tap="() => checkoutTime('month')">月度</view>
        <view :class="{checked: timeUnit === 'year'}"  @tap="() => checkoutTime('year')">年度</view>
      </div>
      <div>
        <div style="position: relative">
          <canvas
            :id="canvasId.name1"
            class="top-chart"
            :canvas-id="canvasId.name1"
            type="2d"
          />
          <canvas
            :id="canvasId.name2"
            class="top-chart-inner"
            :canvas-id="canvasId.name2"
            type="2d"
          />
        </div>
        <div class="top-chart-text">
          <div class="p1">
            销量进度
          </div>
          <div class="p1">
            <span class="text1">{{ data.saleActual }}</span>
            <span class="text2">/</span>
            <span class="text3">{{ data.saleTarget }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="line"></div>
    <div class="statistics">
      <div
        v-for="statistics in statisticsList"
        :key="statistics.id"
        class="top-button"
      >
        <div class="btn-title">
          {{ statistics.title }}
        </div>
        <div class="btn-number">
          {{ statistics.value }}
          <span style="font-size: 26rpx">盒</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Taro, { eventCenter, getCurrentInstance } from "@tarojs/taro";
import { getEnvs } from "@/utils/common";
import "./index.scss";

export default {
  name: "TopChart",
  props: {
    type: {
      type: Number,
      default: () => {
        return 0;
      },
    },
    data: {
      type: Object,
      default: () => {
        return {
          reachRate: 0,
          saleTarget: 0,
          saleActual: 0,
        };
      },
    },
    terminal: {
      type: Object,
      default: () => {
        return {};
      },
    },
    canvasId: {
      type: Object,
      default: () => {
        return {
          name1: "top-chart",
          name2: "top-chart-inner",
        };
      },
    },
  },
  data() {
    return {
      timeUnit: 'month',
      state: {
        ...getEnvs(),
      },
      size: 0,
      reachRate: this.data.reachRate,
    };
  },
  computed: {
    statisticsList() {
      let { reachRate, saleTarget, saleActual } = this.data;
      return [
        {
          id: 1,
          title: "月度扫码",
          value: saleActual,
        },
        {
          id: 2,
          title: "月度扫码目标",
          value: saleTarget,
        },{
          id: 3,
          title: "达成率",
          value: saleTarget,
        },
      ];
    },
    pie() {
      let { windowWidth, pixelRatio } = Taro.getSystemInfoSync();
      const { isWEB, isWEAPP } = this.state;
      let fontSize = windowWidth > 750 ? 40 : windowWidth * 0.0625;

      let mp = 1;
      if (isWEB) {
        mp = 40 / fontSize;
      } else if (isWEAPP) {
        // 像素倍速大于 3 的时候
        if (pixelRatio >= 3)  {
          mp = pixelRatio / 1.5;
        } else {
          // 像素倍速小于3的时候，会造成 borderWidth 过粗，
          // canvas 边框过粗，显示不完整
          // 需要保证 mp 约等于 2
          mp = pixelRatio / 1.1;
        }
        // mp = pixelRatio / 1.5;
      }
      return {
        // 原点x
        x: 120 / mp,
        // 原点y
        y: 120 / mp,
        // 半径
        r: 98 / mp,
        // 边框宽度
        borderWidth: 20 / mp,
        // 终点圆的半径
        endR: 12 / mp,
        // 终点圆的边框宽度
        endBorderWidth: 4 / mp,
        // 起始角度
        startAngle: 135,
        // 结束角度
        endAgle: 45,
      };
    },
  },
  watch: {
    data(val) {
      let { reachRate, saleActual } = val;
      const _reachRate =
        typeof reachRate === "undefined" || saleActual === 0 ? 0 : (reachRate > 100 ? 100 : reachRate);
      this.reachRate = _reachRate;
      this.state.isWEB && this.drawRate(_reachRate);
    },
  },
  created() {
    Taro.onWindowResize(() => {
      this.initPage();
    });
  },
  mounted() {
    this.initPage();
  },
  methods: {
    /**
     * 切换时间
     * @param time
     */
    checkoutTime(time) {
      this.timeUnit = time
    },
    initPage() {
      const { isWEAPP, isWEB } = this.state;
      if (isWEAPP) {
        const onReadyEventId = getCurrentInstance().router.onReady;
        eventCenter.once(onReadyEventId, () => {
          const query = Taro.createSelectorQuery();
          query
            .select(`#${this.canvasId.name1}`)
            .fields({ node: true, size: true })
            .exec((res) => {
              if(res && Array.isArray(res)) {
                const canvas = res[0].node,
                  width = res[0].width,
                  height = res[0].height;
                canvas.width = width;
                canvas.height = height;
                const ctx1 = canvas.getContext("2d");
                this.init(ctx1, {
                  x: width / 2,
                  y: height / 2,
                });
              }
            });

          query
            .select(`#${this.canvasId.name2}`)
            .fields({ node: true, size: true })
            .exec((res) => {
              if(res && Array.isArray(res)) {
                const canvas = res[1].node,
                width = res[1].width,
                height = res[1].height;
                canvas.width = width;
                canvas.height = height;
                const ctx2 = canvas.getContext("2d");

                this.draw(
                  ctx2,
                  {
                    x: width / 2,
                    y: height / 2,
                  },
                  this.reachRate
                );
              }
            });
        });
      } else if (isWEB) {
        Taro.eventCenter.on("onPageReady", () => {
          this.$nextTick(() => {
            const query = Taro.createSelectorQuery();
            query
              .select(this.canvasId.name1)
              .boundingClientRect()
              .exec((res) => {
                this.drawH5();
              });
          });
        });
      }
    },
    drawH5() {
      this.setSize(this.canvasId.name1, (center) => {
        let ctx = Taro.createCanvasContext(this.canvasId.name1, this);
        this.init(ctx, center);
        ctx.draw();
      });
    },
    drawRate(reachRate) {
      this.setSize(this.canvasId.name2, (center) => {
        let ctx = Taro.createCanvasContext(this.canvasId.name2, this);
        this.draw(ctx, center, reachRate);
        ctx.draw();
      });
    },
    setSize(id, callback) {
      let el = document.getElementById(id);
      let width = el.getBoundingClientRect().width;
      let height = el.getBoundingClientRect().height;
      let canvas = el.querySelector("canvas");
      if (canvas) {
        canvas.setAttribute("width", `${width}px`);
        canvas.setAttribute("height", `${height}px`);
        canvas.setAttribute("style", "");
        callback &&
          callback({
            x: width / 2,
            y: height / 2,
          });
      }
    },
    init(ctx, { x, y }) {
      let { r, borderWidth, startAngle, endAgle } = this.pie;
      ctx.beginPath();
      // ctx.strokeStyle = "rgba(255,255,255, 0.1)";
      ctx.strokeStyle = "#E8F0F9";
      ctx.lineCap = "round";
      ctx.lineWidth = borderWidth;
      ctx.arc(x, y, r, (startAngle * Math.PI) / 180, (endAgle * Math.PI) / 180);
      ctx.stroke();
    },
    draw(ctx, { x, y }, num) {
      // 平均 270份
      let part = 2.7;
      let { r, borderWidth, startAngle, endR, endBorderWidth } = this.pie;
      let endAngle = typeof num === "undefined" ? 0 : (num * 2.7) / 180 - 1.25;
      ctx.beginPath();
      ctx.strokeStyle = "#0E5DC3";
      ctx.lineCap = "round";
      ctx.lineWidth = borderWidth;
      ctx.arc(x, y, r, (startAngle * Math.PI) / 180, endAngle * Math.PI);
      ctx.stroke();

      let x1 = Math.cos(endAngle * Math.PI) * r;
      let y1 = Math.sin(endAngle * Math.PI) * r;

      let x0 = x + x1;
      let y0 = y + y1;

      ctx.beginPath();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineCap = "round";
      ctx.lineWidth = endBorderWidth;
      ctx.arc(x0, y0, endR, 0, 2 * Math.PI);

      ctx.stroke();
    }
  },
};
</script>
