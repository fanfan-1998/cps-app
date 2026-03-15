/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: 李洋
 * @LastEditTime: 2021-08-12 19:09:01
 * @Description: file content
 */
import "./index.scss";
export default {
  props: {},
  data() {
    return {
      rules: [
        {
          type: "bm-form-header",
          name: "baseOne",
          title: "终端店铺信息",
          rule: [
            {
              type: "text",
              field: "name",
              value: undefined,
              validate: [{ required: true, message: "请选择终端渠道" }],
              icon: "bm-terminal-channel",
              props: {
                placeholder: "请选择终端渠道"
              }
            },
            {
              type: "text",
              field: "name1",
              value: undefined,
              validate: [{ required: true, message: "请上传店招图片" }],
              props: {
                placeholder: "请上传店招图片"
              }
            }
          ]
        },
        {
          type: "bm-form-header",
          name: "baseTwo",
          title: "营业执照信息",
          rule: []
        }
      ],
      rule: [
        {
          type: "text",
          field: "name",
          value: undefined,
          validate: [{ required: true, message: "请选择终端渠道" }],
          icon: "bm-terminal-channel",
          props: {
            placeholder: "请选择终端渠道"
          }
        },
        {
          type: "text",
          field: "name1",
          value: undefined,
          validate: [{ required: true, message: "请上传店招图片" }],
          props: {
            placeholder: "请上传店招图片"
          }
        }
      ]
    };
  },
  mounted() {
  }
};
