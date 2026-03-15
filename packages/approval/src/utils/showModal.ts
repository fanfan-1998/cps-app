/*
 * @Author: liyang
 * @Date: 2021-09-04 14:01:46
 * @LastEditTime: 2021-10-02 10:41:46
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: /cps-h5/packages/terminal/src/utils/showModal.ts
 */
import vue from "vue";
import { Modal } from 'bm-ui/components';
const ModalConstructor = vue.extend(Modal);

/**
 * @description: 展示modal
 * @param {*} 参数说明请参考bm-ui modal组件
 * @return {*}
 */
function showModal({title = '标题', content = '', isCancelText = false, closable = false, onOk = () => {}, onCancel = () => {}}) {
    const modalDom = new ModalConstructor({
        el: document.createElement('div'),
        propsData:{
            title,
            content,
            visible: true,
            isCancelText,
            closable,
            maskClosable: false,
            onOk: () => {
                onOk && onOk();
                modalDom.$props.visible = false
            }, 
            onCancel: () => {
                onCancel && onCancel();
                modalDom.$props.visible = false
            }, 
        },
        data() {
            return {
                showTitle: title,
                showContent: content
            }
        }
    })
    document.body.appendChild(modalDom.$el);
}

// // 注册为全局组件
// function registryModal() {
//     vue.prototype.$showModal = showModal;
// }
 export default showModal;