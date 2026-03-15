/*
 * @Author: 李洋
 * @Date: 2021-08-11 18:18:22
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-06-21 10:19:19
 * @Description: file content
 */
export default [
  {
    title: "基本信息",
    name: "infoOne",
    rule: [
      // {
      //   type: "input",
      //   field: "terminalCode",
      //   value: "",
      //   validate: [{ required: true, message: "请输入终端编码" }],
      //   props: {
      //     type: "text",
      //     placeholder: "请输入终端编码",
      //   }
      // },
      {
        type: "input",
        field: "terminalName",
        value: "",
        validate: [{ required: true, message: "请输入终端名称" }],
        props: {
          type: "text",
          placeholder: "请输入终端名称",
        }
      },
      // {
      //   type: "picker",
      //   field: "terminalType",
      //   value: '',
      //   validate: [{ required: true, message: "请选择终端类型" }],
      //   props: {
      //     mode: "selector",
      //     dataSource: [],
      //     placeholder: "请选择终端类型"
      //   }
      // },
      // {
      //   type: "picker",
      //   field: "channel",
      //   value: '',
      //   validate: [{ required: true, message: "请选择终端渠道" }],
      //   props: {
      //     mode: "selector",
      //     dataSource: ["烟酒店", "KA渠道", "专卖店"],
      //     placeholder: "请选择终端渠道"
      //   }
      // },
      // {
      //   type: "picker",
      //   field: "orgCode",
      //   value: '',
      //   validate: [{ required: true, message: "请选择所属组织" }],
      //   props: {
      //     mode: "selector",
      //     dataSource: ["烟酒店", "KA渠道", "专卖店"],
      //     placeholder: "请选择所属组织"
      //   }
      // },
      // {
      //   type: "picker",
      //   field: "customerOrgCode",
      //   value: '',
      //   validate: [{ required: true, message: "请选择客户组织" }],
      //   props: {
      //     mode: "selector",
      //     dataSource: ["烟酒店", "KA渠道", "专卖店"],
      //     placeholder: "请选择客户组织"
      //   }
      // },

      {
        type: "location",
        field: "terminalAddress",
        value: '',
        validate: [{ required: true, message: "点击获取终端门店位置" }],
        props: {
          placeholder: "请选择终端地址"
        }
      },
      // {
      //   type: "input",
      //   field: "licenseRegisterNumber",
      //   value: "",
      //   icon: "bm-business-license",
      //   validate: [{ required: true, message: "请输入营业执照注册号" }],
      //   props: {
      //     type: "text",
      //     placeholder: "请输入营业执照注册号",
      //   }
      // },
      // {
      //   type: "input",
      //   field: "licenseFirmName",
      //   value: "",
      //   icon: "bm-terminal-line",
      //   validate: [{ required: true, message: "请输入营业执照企业名称" }],
      //   props: {
      //     type: "text",
      //     placeholder: "请输入营业执照企业名称"
      //   }
      // },
      // {
      //   type: "input",
      //   field: "licensePersonName",
      //   value: "",
      //   icon: "bm-law-executor",
      //   validate: [{ required: true, message: "请输入营业执照法人姓名" }],
      //   props: {
      //     type: "text",
      //     placeholder: "请输入营业执照法人姓名"
      //   }
      // },
      // {
      //   type: "imagePicker",
      //   field: "licenseImagePath",
      //   value: [],
      //   validate: [{ required: true, message: "请上传门店陈列照图片" }],
      //   props: {
      //     placeholder: "请上传门店陈列照"
      //   }
      // },
      // {
      //   type: "imagePicker",
      //   field: "shopImagePath",
      //   value: [],
      //   validate: [{ required: true, message: "请上传店招图片" }],
      //   props: {
      //     placeholder: "请上传店招图片"
      //   }
      // }
    ]
  },

  // {
    // title: "联系人信息",
    // name: "infoThree",
    // rule: [
      // {
      //   type: "input",
      //   field: "contactName",
      //   value: "",
      //   validate: [{ required: true, message: "请输入联系人姓名" }],
      //   icon: "bm-contacts",
      //   props: {
      //     type: "text",
      //     placeholder: "请输入联系人姓名"
      //   }
      // },
      // {
      //   // type: "input",
      //   type: "getPhone",
      //   field: "contactPhone",
      //   value: "",
      //   icon: "bm-address-book",
      //   validate: [
      //     { required: true, message: "请输入联系电话" },
      //     {
      //       pattern: /^1[23456789]\d{9}$/,
      //       message: "请输入正确的手机号"
      //     }
      //   ],
      //   props: {
      //     type: "phone",
      //     maxlength: 11,
      //     placeholder: "点击获取联系电话"
      //   }
      // },
    // ]
  // }
];
