<template>
  <!-- 功能操作 -->
  <div class="operationWrap items">
    <div
      class="item"
      style="margin-bottom: 0;"
    >
      <div class="item-one item-public">
        <div class="public-title">
          <span class="title-border" />功能操作
        </div>
      </div>
      <div
        v-show="type != 'reply'"
        class="form-files"
      >
        <p>附件</p>
        <div>
          <p
            v-for="file,index in files"
            :key="index"
            @click="downloadFile(file.fileCode, file.originalFileName)"
          >
            {{ file.originalFileName }}
          </p>
          <p
            v-if="files.length <= 0"
            class="no-files"
          >
            暂无
          </p>
        </div>
      </div>
      <div
        v-if="type == 'reply'"
        class="form-content form-files"
      >
        <p class="form-content-title">
          沟通内容
        </p>
        <span class="form-content-text">{{ row && row.content ? row.content : "" }}</span>
      </div>
      <div :class="`form-content ${type == 'reply' && (row && row.replyContent) ? 'form-files' :''}`">
        <p class="form-content-title">
          {{ type == 'reply' ? '沟通意见' : '审批意见' }}
        </p>
        <textarea
          v-if="type == 'ready' || (type == 'reply' && row && row.status == 1)"
          v-model="content"
          class="form-textarea"
          :placeholder="`请输入${type == 'reply' ? '沟通' : '审批'}意见`"
          style="width: 100%; min-height: 60px"
          :maxlength="100"
          :auto-height="true"
          @blur="blur"
        />
        <span
          v-if="type == 'reply' && row && row.status == 2"
          class="form-content-text"
        >{{ row && row.replyContent ? row.replyContent : "" }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import "./index.scss";
export default{
  props:{
    type:{
      type:String,
      default:"",
    },
    row:{
      type:Object,
      default:()=>{}
    },
    files:{
      type:Array,
      default:()=>[]
    }
  },
  data() {
    return {
      content:"",
    }
  },
  methods:{
    blur ({ detail }) {
      this.$emit("change", detail.value);
    },
  }
}
</script>