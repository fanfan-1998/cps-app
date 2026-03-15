import classNames from "classnames";
import { uuid } from "../utils/common";
import Taro from "@tarojs/taro";
import { getBaseUrl } from "@/utils/common";
import './index.scss';
interface MatrixFile extends Partial<File> {
  type: "blank" | "btn";
  uuid: string;
  url?: string;
}

// 生成 jsx 二维矩阵
const generateMatrix = (
  files: MatrixFile[],
  col: number,
  showAddBtn: boolean
) => {
  const matrix: Array<MatrixFile>[] = [];
  const length = showAddBtn ? files.length + 1 : files.length;
  const row = Math.ceil(length / col);
  for (let i = 0; i < row; i++) {
    if (i === row - 1) {
      // 最后一行数据加上添加按钮
      const lastArr = files.slice(i * col);
      if (lastArr.length < col) {
        if (showAddBtn) {
          lastArr.push({ type: "btn", uuid: uuid() });
        }
        // 填补剩下的空列
        for (let j = lastArr.length; j < col; j++) {
          lastArr.push({ type: "blank", uuid: uuid() });
        }
      }
      matrix.push(lastArr);
    } else {
      matrix.push(files.slice(i * col, (i + 1) * col));
    }
  }
  return matrix;
};

const ENV = Taro.getEnv();

const AtImagePicker = {
  name: "AtImagePicker",
  props: {
    title: { type: String, default: undefined },
    required: { type: Boolean, default: false },
    customStyle: {
      type: [Object, String],
      default: function() {
        return {};
      }
    },
    className: {
      type: [Object, String],
      default: function() {
        return {};
      }
    },
    files: {
      type: Array,
      default: function() {
        return [];
      }
    },
    mode: {
      type: String,
      default: "aspectFill",
      validator: val => {
        const modes = [
          "scaleToFill",
          "aspectFit",
          "aspectFill",
          "widthFix",
          "top",
          "bottom",
          "center",
          "left",
          "right",
          "top left",
          "top right",
          "bottom left",
          "bottom right"
        ];
        return modes.includes(val);
      }
    },
    showAddBtn: {
      type: Boolean,
      default: true
    },
    multiple: {
      type: Boolean,
      default: false
    },
    length: {
      type: Number,
      default: 3
    },
    onChange: {
      type: Function,
      default: function() {
        return function() {};
      }
    },
    onImageClick: {
      type: Function,
      default: function() {
        return function() {};
      }
    },
    onFail: {
      type: Function,
      default: function() {
        return function() {};
      }
    },
    sourceType: {
      type: Array,
      default: () => ["album", "camera"]
    },
    count: {
      type: Number,
      default: 1
    },
    // 展示数量
    showNum: {
      type: Number,
      default: 99
    },
    /** 上传图片的image*/
    uploadIcon: {
      type: String,
      default: undefined
    },
    /** 上传图片的最大尺寸*/
    maxSize: {
      type: Number,
      default: 10
    },
    /** 上传图片的最小尺寸*/
    minSize: {
      type: Number,
      default: 0
    },
    /** 上传图片的尺寸单位 B KB M*/
    unitSize: {
      type: String,
      default: 'M'
    },
    disabled: {
      type: Boolean,
      default: false
    },
    /** 上传图片地址*/
    uploadUrl: {
      type: String,
      default: undefined
    }
  },
  computed: {
    rootCls() {
      return classNames("at-image-picker", this.className);
    },
    matrix() {
      const { files, length = 4, showAddBtn = true, showNum } = this;
      const _files = files || [];
      const rowLength = length <= 0 ? 1 : length;
      const data = generateMatrix(_files.slice(0, showNum), rowLength, showAddBtn);
      const _data: any[] = []
      data.forEach((v) => {
        v.forEach((item) => {
          if(item.url) {
            _data.push(item)
          }
        })
      })
      return { data, isImageLength: _data.length};
    }
  },
  data() {
    return {
      baseUrl: process.env.NODE_ENV
    }
  },
  watch: {
    title(val) {
      console.log(val);
    }
  },
  methods: {
    getDisabled(item ) {
      if(this.disabled) {
        return false;
      }
      return !item.url && this.showNum > this.matrix.isImageLength
    },
    chooseFile(): void {
      const _this = this;
      const { files = [], multiple, count, sizeType, sourceType } = this;
      const filePathName =
        ENV === Taro.ENV_TYPE.ALIPAY ? "apFilePaths" : "tempFiles";
      // const count = multiple ? 99 : 1
      const params: any = {};
      if (multiple) {
        params.count = 99;
      }
      if (count) {
        params.count = count;
      }
      if (sizeType) {
        params.sizeType = sizeType;
      }
      if (sourceType) {
        params.sourceType = sourceType;
      }
      Taro.chooseImage(params)
        .then(res => {
          console.log('Taro.chooseImage', res)

          let targetFiles;
          const size =  res.tempFiles[0]?.size || 0;

          let regSize = size / 1024 / 1024;
          switch(this.unitSize) {
            case 'B':
              regSize = size
              break;
            case 'KB':
              regSize = size / 1024
              break;
            default:
              regSize = size / 1024 / 1024
              break;
          }
          if( regSize <= this.maxSize && regSize >= this.minSize) {
            console.log('??????????????')
            Taro.showLoading({
              title: "上传中...",
              mask: true,
            });
            Taro.uploadFile(
              {
                name: "file",
                fileName: res.tempFiles[0]?.originalFileObj?.name,
                filePath: res.tempFiles[0]?.path,
                url: _this.uploadUrl ? _this.uploadUrl : `${getBaseUrl()}/crm-venus/v1/venus/files/fileUpload/1`
              }).then((res) => {
                const newRes = JSON.parse(res.data) || {};
                targetFiles = newRes.data ? newRes.data : [];
                targetFiles.forEach(item => {
                  item.url = getBaseUrl() + '/crm-venus/v1/venus/images/' + item.id + '.id'
                })

                if(newRes.code === 401) {
                  Taro.showToast({
                    title: newRes.message,
                    icon: "none",
                    duration: 3000
                  });
                }
                const newFiles = [...files, ...targetFiles]
                this.onChange(newFiles, "add");
                Taro.hideLoading()
              }).catch(() =>{
                console.log('xxxxxx222')
                Taro.hideLoading()
                this.onChange([], "add")
              })
          } else {
            let title = this.maxSize;
            if(regSize < this.minSize ) {
              title = `不低于${this.minSize}`
            }
            if(regSize > this.maxSize ) {
              title = `不超过${this.maxSize}`
            }
            Taro.showToast({
              title: `图片大小${title}${this.unitSize}`,
              icon: "none",
              duration: 3000
            });
            this.onChange([], "add")
          }
        })
        .catch(this.onFail);
    },

    handleImageClick(idx: number): void {
      this.onImageClick && this.onImageClick(idx, this.files[idx]);
    },

    handleRemoveImg(idx: number): void {
      const { files = [] } = this;
      if (ENV === Taro.ENV_TYPE.WEB) {
        window.URL.revokeObjectURL(files[idx].url);
      }
      const newFiles = files.filter((_, i) => i !== idx);
      this.onChange(newFiles, "remove", idx);
    }
  }
};

export default AtImagePicker;
