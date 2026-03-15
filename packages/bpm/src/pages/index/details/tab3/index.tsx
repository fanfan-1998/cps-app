/*
 * @Author: kasuie
 * @Date: 2022-09-28 18:04:16
 * @LastEditors: yangzhang
 * @LastEditTime: 2023-06-16 10:16:31
 * @Description: 流程图查看组件
 */
import { Component, Vue, Prop, Ref } from "vue-property-decorator";

import BpmnJS from "bpmn-js/lib/Modeler";

import {
    append as svgAppend,
    attr as svgAttr,
    create as svgCreate
} from 'tiny-svg'
import { query as domQuery } from 'min-dom';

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
                this.$nextTick(() => {
                    this.importBpmn(_val);
                });
            },
        },
    }
})
export default class BpmView extends Vue {

    //画布ref
    @Ref('bpm-view-canvas') readonly bpmviewcanvas!: any;

    @Prop({ required: true }) diagramXML: String;

    @Prop({ default: null }) processHistorics: Array<Record<string,any>> | null

    bpmnModel: any = null; // bpmn对象


    mounted() {
        this.initBpmn()
    }

    //初始化 bpmn
    initBpmn() {
        this.bpmnModel = new BpmnJS({
            container: this.bpmviewcanvas,
            additionalModules: [
                {
                    paletteProvider: ["value", ''], //禁用/清空左侧工具栏
                    labelEditingProvider: ["value", ''], //禁用节点编辑
                    contextPadProvider: ["value", ''], //禁用图形菜单
                    bendpoints: ["value", {}], //禁用连线拖动
                    zoomScroll: ["value", ''], //禁用滚动
                    move: ['value', ''] //禁用单个图形拖动
                },
                DrawModule,
            ],
            moddleExtensions: {
                Flowable: Descriptor
            }
        });
        this.importBpmn(this.diagramXML);
    }



    async importBpmn(xml) {
        if (!xml) {
            if(this.bpmnModel){
                this.bpmnModel.clear()
            }
            return
        }
        try {
            const result = await this.bpmnModel.importXML(xml);
            const { warnings } = result;
            if(this.processHistorics){
                this.setColor()
            }
            const canvas = this.bpmnModel.get('canvas');
            // console.log(canvas);
            // canvas.zoom('fit-viewport', 'auto');
            canvas.zoom(1,'auto');
            // const node = canvas._viewport;
            // node.setAttribute('transform',`matrix(1,0,0,1,-350,-80)`);


            console.log(warnings);
        } catch (err: any) {
            console.log(err.message, err.warnings);
        }
    }
    //创建箭头
    createArrow(){
        const marker = svgCreate('marker');
        const markerActivities = svgCreate('marker');

        svgAttr(marker, {
            id: 'sequenceflow-arrow-notPass',
            viewBox: '0 0 20 20',
            refX: '11',
            refY: '10',
            markerWidth: '10',
            markerHeight: '10',
            orient: 'auto',
        });

        svgAttr(markerActivities, {
            id: 'sequenceflow-arrow-passed',
            viewBox: '0 0 20 20',
            refX: '11',
            refY: '10',
            markerWidth: '10',
            markerHeight: '10',
            orient: 'auto',
        });

        const path = svgCreate('path');
        const pathActivities = svgCreate('path');

        svgAttr(path, {
            d: 'M 1 5 L 11 10 L 1 15 Z',
            style:
                ' stroke-width: 1px; stroke-linecap: round; stroke-dasharray: 10000, 1; stroke: #ff0000;fill:#ff0000;',
        });
        svgAttr(pathActivities, {
            d: 'M 1 5 L 11 10 L 1 15 Z',
            style:
                ' stroke-width: 1px; stroke-linecap: round; stroke-dasharray: 10000, 1; stroke: #a1ea68;fill:#a1ea68;',
        });

        const defs = domQuery('defs');
        svgAppend(marker, path);
        svgAppend(defs, marker);
        svgAppend(markerActivities, pathActivities);
        svgAppend(defs, markerActivities);
    }

    //设置节点、流转线颜色
    setColor() {
        //生成要使用的流转线箭头(箭头要加上颜色需要单独生成)
        this.createArrow();

        //获取canvas实例
        const canvas = this.bpmnModel.get("canvas");
        //循环走过、进行中的节点分别加上颜色
        this.processHistorics.forEach(elem => {
            const shapeId = elem.activityId;
            const present = elem.present;
            if (!present) { //已经走过的节点
                canvas.addMarker(shapeId, "highlight-passed");
            } else { //进行中节点
                canvas.addMarker(shapeId, "highlight-current");
            }
        })

        //获取所有元素
        const allShapes = this.bpmnModel.get("elementRegistry").getAll();

        //过滤出流转线
        const sequenceFlows = allShapes.filter(elem => elem.type === 'bpmn:SequenceFlow');

        //循环所有流转线，判断每条流转线前后节点状态
        sequenceFlows.forEach(elem => {
            const shapeId = elem.id;
            //来源节点
            const source = elem.source;
            //目标节点
            const target = elem.target;
            //判断前后是否已经走过或者进行中
            const passed = source
            && target
            && this.processHistorics.some(item => item.activityId === source.id)
            && this.processHistorics.some(item => item.activityId === target.id)
            ? true
            : false;

            if(passed){
                canvas.addMarker(shapeId, "highlight-passed");
            }
        });
        // console.log(allShapes, modeling);
    }


    beforeDestroy() {
        this.bpmnModel.destroy();
    }



    render() {
        return (
            <div class="bpm-view-box">
                <div ref="bpm-view-canvas" class="bpm-view-canvas" ></div>
            </div>
        )

    }
}
