/*
 * @Author: kasuie
 * @Date: 2022-09-28 18:04:16
 * @LastEditors: yangzhang
 * @LastEditTime: 2023-06-16 10:16:05
 * @Description: 流程图查看组件
 */
import { Component, Vue, Prop, Ref } from "vue-property-decorator";

import BpmnJS from "bpmn-js/lib/Modeler";

import DrawModule from "@/plugins/bpm-js/draw";

// 自定义的属性解析文件
import Descriptor from "@/plugins/bpm-js/flowable/descriptor.json";

import './index.less'



@Component({
  watch: {
    diagramXML: {
      deep: true,
      immediate: true,
      handler: function (_val) {
        if (_val) {
          this.$nextTick(() => {
            this.importBpmn(_val);
          });
        }
      },
    },
  },
})
export default class BpmStart extends Vue {
  //画布ref
  @Ref("bpm-start-canvas") readonly bpmStartcanvas!: any;

  //流程图xml
  @Prop({ required: true }) diagramXML: string;

  //流程图节点数据
  @Prop({ default: () => [] }) processTemplateNodes: Array<Record<string, any>>;


  bpmnModel: any = null; // bpmn对象


  mounted() {
    this.initBpmn();
    this.addEventBusListener();
  }

  //初始化bpmn
  initBpmn() {
    this.bpmnModel = new BpmnJS({
      container: this.bpmStartcanvas,
      additionalModules: [
        {
          paletteProvider: ["value", ""], //禁用/清空左侧工具栏
          labelEditingProvider: ["value", ""], //禁用节点编辑
          contextPadProvider: ["value", ""], //禁用图形菜单
          bendpoints: ["value", {}], //禁用连线拖动
          zoomScroll: ["value", ""], //禁用滚动
          move: ["value", ""], //禁用单个图形拖动
        },
        DrawModule,
      ],
      moddleExtensions: {
        Flowable: Descriptor,
      },
    });

    let bpmnRenderer = this.bpmnModel.get("bpmnRenderer");
    bpmnRenderer.setApprove();
    console.log("bpmnRenderer>>>>", this.bpmnModel);
    console.log(bpmnRenderer.type);

    this.importBpmn(this.diagramXML);
  }

  //元件事件监听
  addEventBusListener(): void {
    const eventBus = this.bpmnModel.get("eventBus"); // 需要使用eventBus
    const eventTypes = ["element.click"]; // 需要监听的事件集合

    eventTypes.forEach((eventType) => {
      eventBus.on(eventType, (e: Record<string, any>) => {
        if (eventType === "element.click") {
          //当前点击element
          const element = this.getElement(e.element.id);
          if (element.type !== "bpmn:Process") {
            const nodeState = this.processTemplateNodes.find(
              (elem) => elem.processTaskId === e.element.id
            );
            if (
              element &&
              element.businessObject &&
              typeof element.businessObject.implementation !== "undefined" &&
              element.businessObject.implementation === "1"
            ) {
              this.$emit("add-approve", nodeState, element);
            } else if (element.type === "bpmn:EndEvent") {
              this.$emit("end", nodeState, element);
            } else {
              this.$emit("element-click", nodeState, element);
            }
          }
        }
      });
    });
  }


  //获取element
  getElement(id: string): Record<string, any> | undefined {
    const elementRegistry = this.bpmnModel.get("elementRegistry");
    return elementRegistry.get(id);
  }

  //导入流程图
  async importBpmn(xml: string) {
    console.log(xml);
    try {
      const result = await this.bpmnModel.importXML(xml);
      const { warnings } = result;
      const canvas = this.bpmnModel.get("canvas");
      // canvas.zoom('fit-viewport', 'auto');
      canvas.zoom(1,'auto');
      // const mstr = `matrix(1,0,0,1,-350,-80)`;
      // const node = canvas._viewport;
      // node.setAttribute("transform", mstr);
      console.log(warnings);
    } catch (err) {
      console.log(err);
    }
  }

  //销毁
  beforeDestroy() {
    this.bpmnModel.destroy();
  }

  render() {
    return (
      <div
        class="bpm-start-box"
      >
        <div
          ref="bpm-start-canvas"
          class="bpm-canvas"
        ></div>
      </div>
    );
  }
}
