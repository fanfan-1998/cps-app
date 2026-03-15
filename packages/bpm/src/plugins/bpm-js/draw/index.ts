/*
 * @Author: chenlei
 * @Date: 2022-08-08 16:37:27
 * @LastEditors: chenlei
 * @LastEditTime: 2022-08-08 16:39:16
 * @Description:
 */
import BpmnRenderer from "./BpmnRenderer";
import TextRenderer from "bpmn-js/lib/draw/TextRenderer";
import PathMap from "bpmn-js/lib/draw/PathMap";

export default {
  __init__: ["bpmnRenderer"],
  bpmnRenderer: ["type", BpmnRenderer],
  textRenderer: ["type", TextRenderer],
  pathMap: ["type", PathMap],
};
