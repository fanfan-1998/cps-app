<template>
  <div
    v-if="show"
    class="scan-code-modal"
    @click="$emit('update:show', false)"
  >
    <div
      class="scan-code-modal_body"
      @click.stop=""
    >
      <div class="scan-code-modal_title">
        筛选
      </div>
      <div class="scan-code_form">
        <template v-for="(i,index) in formOptions">
          <div  :key="(i.field + index)">
            <div
              v-if="i.title"
              class="scan-code_form_title"
            >
              {{ i.title }}
            </div>
            <input
              v-if="i.type === 'input'"
              v-model="params[i.field]"
              type="text"
              :placeholder="'请输入' + i.title"
            >
            <div v-if="i.type === 'dateRange'">
              <div class="scan-code_form_date">
                <div class="date-box">
                  <picker
                    mode="date"
                    :end="params[i.field2]"
                    @change="e => onDateChange(e, i.field, i)"
                  >
                    <div>
                      <span>{{ params[i.field] || '请选择' }}</span>
                      <i
                        v-if="!params[i.field]"
                        class="iconfont bm-down"
                      />
                    </div>
                  </picker>
                  <i
                    v-if="params[i.field]"
                    class="iconfont bm-close-circle"
                    @click="onCloseDate(i.field)"
                  />
                </div>
                <span>至</span>
                <div class="date-box">
                  <picker
                    mode="date"
                    :start="params[i.field]"
                    @change="e => onDateChange(e, i.field2, i)"
                  >
                    <div>
                      <span>{{ params[i.field2] || '请选择' }}</span>
                      <i
                        v-if="!params[i.field2]"
                        class="iconfont bm-down"
                      />
                    </div>
                  </picker>
                  <i
                    v-if="params[i.field2]"
                    class="iconfont bm-close-circle"
                    @click="onCloseDate(i.field2)"
                  />
                </div>
              </div>
              <div
                v-if="i.quickOptions && i.quickOptions.length > 0"
                class="quick-options-box"
              >
                <p
                  v-for="(quick, index) in i.quickOptions"
                  :key="index"
                  :class="{'active': params[i.quickField] === quick.value}"

                  @click="setQuickDate(quick, i)"
                >
                  {{ quick.label }}
                </p>
              </div>
            </div>
            <div
              v-if="i.type === 'select'"
              class="date-box"
            >
              <picker
                mode="selector"
                :range="i.range"
                :range-key="i.rangeKey"
                @change="e => onSelectChange(e, i.field, i)"
              >
                <div>
                  <span>{{ params[i.field + 'Name'] || '请选择' }}</span>
                  <i
                    v-if="!params[i.field]"
                    class="iconfont bm-down"
                  />
                </div>
              </picker>
              <i
                v-if="params[i.field]"
                class="iconfont bm-close-circle"
                @click="onCloseSelect(i.field)"
              />
            </div>
          </div>
        </template>
      </div>
      <div class="button-box">
        <div
          class="button-sxg default"
          @click="reset"
        >
          重置
        </div>
        <div
          class="button-sxg"
          @click="confirm"
        >
          确认
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import './index.scss'
import request from "../../utils/request";

export default {
  name: "SearchFormModal",
  props: ['show', 'options', 'defaultParams', 'value'],
  data() {
    return {
      dictObj: {},
      params: {},
      formOptions: [],
      initializedDefaultParams: false, // 是否已经初始化过默认值
    }
  },
  // computed: {
  //   formOptions() {
  //     return this.setFormOptions(this.options)
  //   }
  // },
  watch: {
    show(val) {
      if(val) {
        if(!this.initializedDefaultParams) {
          this.setDefaultParams()
        }
      }
    },
    options: {
      handler(val) {
        this.formOptions = val
        this.params = {}
        this.setFormOptions(this.options)
      },
      immediate: true,
      deep: true,
    }
  },
  created() {
    console.log('created');
    this.initializedDefaultParams = false
  },
  methods: {
    /**
     * 设置默认查询条件
     */
    setDefaultParams() {
      if(!this.defaultParams) return;
      console.log('setDefaultParams', this.value, this.defaultParams);
      const fields = []
      this.options.forEach(item => {
        if (item.type === 'dateRange') {
          fields.push(item.field)
          fields.push(item.field2)
          fields.push(item.quickField)
        } else if(item.type === 'select') {
          fields.push(item.field + 'Name')
        } else {
          fields.push(item.field)
        }
      });
      for (let i of fields) {
        this.defaultParams[i] && this.setSearchField(i, this.defaultParams[i])
        if(this.value && this.value[i]) {
          this.setSearchField(i, this.value[i])
        }
      }
      this.initializedDefaultParams = true
    },

    /**
     * 切换快捷日期选项
     * @param value
     * @param option
     */
    setQuickDate(value, option) {
      console.log(this.params, value);
      this.params[option.field] = "";
      this.params[option.field2] = "";
      this.params[option.quickField] = value.value;
    },

    /**
     * 设置配置项
     * @param options
     * @returns {*}
     */
    setFormOptions(options) {
      const dictFields = []
      console.log('setFormOptions', this.value, this.params);
      options.forEach(item => {
        this.setFieldValue(item.field, this.value)

        if (item.type === 'dateRange') { // 时间范围选择器
          this.setFieldValue(item.field2, this.value)
          item.quickOptions && item.quickOptions.length && this.setFieldValue(item.quickField, this.value)
        }
        if (item.type === 'select') { // 时间范围选择器
          this.setFieldValue(item.field + 'Name', this.value)
        }
        if (item.dictCode) {
          dictFields.push(item.dictCode)
        }
      })

      this.getDictCode(dictFields)
      return options
    },

    /**
     * 设置字段值
     * @param field
     * @param value
     */
    setFieldValue(field, value) {
      if(!this.isField(field, this.params)) { // 字段没有编辑过 或者没有被初始值
        this.setSearchField(field, ( value && value[field] ) ? value[field] : '')
      } { // 字段已存在 或 已编辑过
        this.params[field] = ( value && value[field] ) ? value[field] :  this.params[field]
      }
    },

    /**
     * 字段是否存在
     * @param field
     * @param data
     * @returns {boolean}
     */
    isField(field, data) {
      return data.hasOwnProperty(field);
    },

    /**
     * 设置查询字段
     * @param field 字段名
     * @param data
     */
    setSearchField(field, data) {
      this.$set(this.params, field, data || "")
    },

    /**
     * 获取数据字典
     * @param dictFields 数据字典code
     */
    async getDictCode(dictFields = ['code-type-sxg', 'EnterType']) {
      const dictFieldsToString = '?dictTypeCodeList=' + dictFields.join('&dictTypeCodeList=')
      const res = await request.get("/crm-mdm/v1/dictionary/dictdata/findByDictTypeCodeList" + dictFieldsToString)
      this.dictObj = {...res}
    },

    /**
     * 时间 - 清除
     * @param name
     */
    onCloseDate(name) {
      this.params[name] = ''
    },
    /**
     * 下拉框 - 清除
     * @param name
     */
    onCloseSelect(name) {
      this.params[name] = ''
      this.params[name + 'Name'] = ''
    },

    /**
     * 时间 - 选择
     * @param e
     * @param name
     * @param option
     */
    onDateChange(e, name, option) {
      this.$nextTick(() => {
        this.params[name] = e.detail.value
        if (option.quickOptions && option.quickOptions.length > 0) {
          this.params[option.quickField] = ''
        }
      })
    },
    /**
     * 下拉框 - 选择
     * @param e
     * @param name
     * @param option
     */
    onSelectChange(e, name, option) {
      this.params[name] = option.range[e.detail.value].dictCode
      this.params[name + 'Name'] = option.range[e.detail.value].dictValue
    },

    async reset() {
      console.log(this.defaultParams, 'reset');
      for (let i in this.params) {
        this.params[i] = this.defaultParams[i] || ""
      }
      console.log(this.params);
      this.$emit('confirm', this.params)
    },

    async confirm() {
      console.log(this.params, 'confirm');
      this.$emit('confirm', this.params)
      this.$emit('update:show', false)
    }
  }
}
</script>

<style scoped>

</style>
