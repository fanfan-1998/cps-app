<!--
 * @Author: yangzhang
 * @Date: 2022-10-14 15:41:33
 * @LastEditors: yangzhang
 * @LastEditTime: 2022-10-14 15:56:38
 * @Descripttion:
-->
<template>
  <div class="form_select_item">
    <div class="at-input__title" :class="{'at-input__title--required':required}">{{title}}</div>
      <div class="at-input__input">
        <div class="form-select-value" v-if="value">
          {{ value }}
        </div>
        <div class="form-select-placeholder" v-else>{{placeholder?placeholder:`请选择${title}`}}</div>
      </div>
      <slot>
        <at-icon value="chevron-right" size="28" color="#999999" />
      </slot>
  </div>
</template>

<script>
import './index.scss'
export default {
  props:{
    //是否必填
    required:{
        type:Boolean,
        default:false
    },
    //value
    value:{
      type:[String,Number],
      default:''
    },
    //占位placeholder
    placeholder:{
      type:String,
      default:''
    },
    title:{
      type:String,
      default:''
    }
  }
}

</script>
