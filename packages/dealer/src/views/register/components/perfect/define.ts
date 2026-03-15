/*
 * @Author: 李洋
 * @Date: 2021-08-11 18:18:22
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-10-14 14:26:59
 * @Description: file content
 */
export default [
  {
    title: "终端店铺信息",
    name: "infoOne",
    rule: [
      {
        type: "picker",
        field: "channel",
        value: undefined,
        label: undefined,
        validate: [{ required: true, message: "请选择终端渠道" }],
        icon: "bm-terminal-channel",
        props: {
          mode: "selector",
          // dataSource: [
          //   {label: '烟酒店', value: '0'},
          //   {label: 'KA渠道', value: '1'},
          //   {label: '专卖店', value: '2'}
          // ],
          dataSource: ["烟酒店", "KA渠道", "专卖店"],
          placeholder: "请选择终端渠道"
        }
      },
      {
        type: "imagePicker",
        field: "shopSign",
        value: undefined,
        validate: [{ required: true, message: "请上传店招图片" }],
        props: {
          placeholder: "请上传店招图片"
        }
      }
    ]
  },
  {
    title: "营业执照信息",
    name: "infoTwo",
    rule: [
      {
        type: "imagePicker",
        field: "businessLicense",
        value: undefined,
        validate: [{ required: true, message: "请上传营业执照图片" }],
        props: {
          placeholder: "请上传营业执照图片(带有注册号的一面)"
        }
      },
      {
        type: "input",
        field: "registrationNumber",
        value: undefined,
        icon: "bm-business-license",
        validate: [{ required: true, message: "请输入营业执照注册号" }],
        props: {
          type: "text",
          placeholder: "请输入营业执照注册号",
          disabled: true
        }
      },
      {
        type: "input",
        field: "companyName",
        value: undefined,
        icon: "bm-terminal-line",
        validate: [{ required: true, message: "请输入营业执照企业名称" }],
        props: {
          type: "text",
          placeholder: "请输入营业执照企业名称"
        }
      },
      {
        type: "input",
        field: "legalPersonSName",
        value: undefined,
        icon: "bm-law-executor",
        validate: [{ required: true, message: "请输入营业执照法人姓名" }],
        props: {
          type: "text",
          placeholder: "请输入营业执照法人姓名"
        }
      },
      {
        type: "input",
        field: "idNumber",
        value: undefined,
        icon: "bm-id-card",
        validate: [
          { required: true, message: "请输入营业执照法人身份证号码" },
          {
            pattern: /(^\d{8}(0\d|10|11|12)([0-2]\d|30|31)\d{3}$)|(^\d{6}(18|19|20)\d{2}(0\d|10|11|12)([0-2]\d|30|31)\d{3}(\d|X|x)$)/,
            message: "请输入正确的身份证号"
          }
        ],
        props: {
          type: "idcard",
          maxlength: 18,
          placeholder: "请输入营业执照法人身份证号码"
        }
      }
    ]
  },
  {
    title: "联系人信息",
    name: "infoThree",
    rule: [
      {
        type: "input",
        field: "contactPersonName",
        value: undefined,
        validate: [{ required: true, message: "请输入联系人姓名" }],
        icon: "bm-contacts",
        props: {
          type: "text",
          placeholder: "请输入联系人姓名"
        }
      },
      {
        type: "input",
        field: "contactPersonPhone",
        value: undefined,
        icon: "bm-address-book",
        validate: [
          { required: true, message: "请输入联系电话" },
          {
            pattern: /^1[23456789]\d{9}$/,
            message: "请输入正确的手机号"
          }
        ],
        props: {
          type: "phone",
          maxlength: 11,
          placeholder: "请输入联系电话"
        }
      },
      {
        type: "input",
        field: "code",
        value: undefined,
        icon: "bm-safety",
        validate: [{ required: true, message: "请输入验证码" }],
        props: {
          type: "code",
          placeholder: "请输入验证码"
        }
      }
    ]
  }
];
