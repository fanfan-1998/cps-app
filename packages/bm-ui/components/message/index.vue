<!--
 * @Author: your name
 * @Date: 2021-09-14 14:39:31
 * @LastEditTime: 2021-09-14 14:40:06
 * @LastEditors: your name
 * @Description: In User Settings Edit
 * @FilePath: /cps-h5/packages/bm-ui/components/message/index.vue
-->
<template>
  <view
    :class="
      classNames(
        {
          'at-message': true,
          'at-message--show': isOpened,
          'at-message--hidden': !isOpened,
        },
        `at-message--${type}`,
        className
      )
    "
    style="{customStyle}"
  >
    {{ message }}
  </view>
</template>

<script lang="ts">
import Message from './index'
export default Message
</script>
