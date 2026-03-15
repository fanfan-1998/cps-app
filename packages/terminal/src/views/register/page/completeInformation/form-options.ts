export default [
  {
    title: "终端店铺信息",
    name: "infoOne",
    rule: [
      {
        type: "select",
        field: "primaryChannel",
        value: '',
        label: '',
        validate: [{required: true, message: "请选择一级渠道"}],
        subordinate: ['secondaryChannel', 'tertiaryChannel'],
        props: {
          mode: "selector",
          dataSource: [],
          placeholder: "请选择一级渠道",
          option: {label: "name", value: "code"},
        }
      },
      {
        type: "select",
        field: "secondaryChannel",
        value: '',
        label: '',
        subordinate: ['tertiaryChannel', 'tertiaryChannelName'],
        validate: [{required: true, message: "请选择二级渠道"}],
        props: {
          mode: "selector",
          dataSource: [],
          placeholder: "请选择二级渠道",
          option: {label: "name", value: "code"},
        }
      },
      {
        type: "select",
        field: "tertiaryChannel",
        value: '',
        label: '',
        props: {
          mode: "selector",
          dataSource: [],
          placeholder: "请选择三级渠道",
          option: {label: "name", value: "code"},
        }
      },
      {
        type: "imagePicker",
        field: "shopImagePath",
        value: [],
        validate: [{required: true, message: "请上传店招图片"}],
        props: {
          placeholder: "请上传店招图片"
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
        field: "fullName",
        value: "",
        validate: [{required: true, message: "请输入联系人姓名"}],
        props: {
          type: "text",
          placeholder: "请输入联系人姓名",

        }
      },
      {
        type: "input",
        field: "userPhone",
        value: "",
        validate: [{required: true, message: "请输入联系人电话"}],
        props: {
          type: "number",
          placeholder: "请输入联系人电话"
        }
      },
      {
        type: "getPhone",
        field: "smsValidateCode",
        value: "",
        icon: "bm-address-book",
        validate: [
          {required: true, message: "请输入验证码"},
        ],
        props: {
          type: "phone",
          maxlength: 11,
          placeholder: "获取验证码"
        }
      },
      {
        type: "input",
        field: "identityCardNumber",
        value: "",
        // validate: [{required: true, message: "请输入联系人身份证号"}],
        props: {
          type: "text",
          placeholder: "请输入联系人身份证号"
        }
      },
      {
        type: "imagePicker",
        value: [],
        field: "identityCardPicture",
        // validate: [{required: true, message: "请上传身份证照片"}],
        props: {
          placeholder: "请上传身份证照片(人像面)"
        }
      }
    ]
  },

  {
    title: "营业执照信息",
    name: "infoTwo",
    rule: [
      {
        type: "input",
        field: "licenseRegisterNumber",
        value: "",
        icon: "bm-business-license",
        validate: [{ required: true, message: "请输入营业执照注册号" }],
        props: {
          type: "text",
          placeholder: "请输入营业执照注册号",
        }
      },
      {
        type: "input",
        field: "licenseFirmName",
        value: "",
        icon: "bm-terminal-line",
        validate: [{ required: true, message: "请输入营业执照企业名称" }],
        props: {
          type: "text",
          placeholder: "请输入营业执照企业名称"
        }
      },
      {
        type: "input",
        field: "licensePersonName",
        value: "",
        icon: "bm-law-executor",
        validate: [{ required: true, message: "请输入营业执照法人姓名" }],
        props: {
          type: "text",
          placeholder: "请输入营业执照法人姓名"
        }
      },
      {
        type: "input",
        field: "licensePersonIdentification",
        value: "",
        // validate: [{required: true, message: "请填写营业执照法人身份证号"}],
        icon: "bm-contacts",
        props: {
          type: "text",
          placeholder: "请填写营业执照法人身份证号"
        }
      },
      {
        type: "imagePicker",
        field: "licenseImagePath",
        value: [],
        validate: [{ required: true, message: "请上传营业执照照片" }],
        props: {
          placeholder: "请上传营业执照照片"
        }
      },
    ]
  },

  {
    title: "食品经营许可证信息",
    name: "infoFour",
    rule: [
      {
        type: "input",
        field: "foodBusinessLicense",
        value: "",
        icon: "bm-business-license",
        props: {
          type: "text",
          placeholder: "请填写经营许可证号",
        }
      },
      {
        type: "imagePicker",
        field: "foodBusinessLicenseNumber",
        value: [],
        props: {
          placeholder: "请上传经营许可证照片"
        }
      },
    ]
  },

  {
    title: "药品经营许可证信息",
    name: "infoFive",
    rule: [
      {
        type: "input",
        field: "drugDistributionLicense",
        value: "",
        icon: "bm-business-license",
        props: {
          type: "text",
          placeholder: "请填写经营许可证号",
        }
      },
      {
        type: "imagePicker",
        field: "drugDistributionLicenseNumber",
        value: [],
        props: {
          placeholder: "请上传经营许可证照片"
        }
      },
    ]
  },
]
