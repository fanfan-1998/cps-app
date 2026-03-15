/*
 * @Author: liyang
 * @Date: 2021-09-04 14:01:46
 * @LastEditTime: 2021-11-30 15:15:14
 * @LastEditors: liyang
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
function showModal({ title = '标题', content = '', isCancelText = false, closable = false, onOk = () => { }, onCancel = () => { } }) {
    if (process.env.TARO_ENV === "weapp") {
        wx.showModal({
            title,
            content,
            showCancel: isCancelText,
            success(res) {
                if (res.confirm) {
                    onOk && onOk();
                } else if (res.cancel) {
                    onCancel && onCancel();
                }
            }
        })
    } else {
        const modalDom = new ModalConstructor({
            el: document.createElement('div'),
            propsData: {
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

}

// // 注册为全局组件
// function registryModal() {
//     vue.prototype.$showModal = showModal;
// }
export default showModal;