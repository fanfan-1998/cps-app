<!--
 * @Author: liyang
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-05-22 09:54:24
 * @Description: 空白页
-->
<template>
  
</template>
<script>
import { getOpenId, getUrlPrames } from "@/utils/common";
import { mapState } from "vuex";
export default {
  name: "Blank",
  data() {
    return {};
  },
  computed: mapState({
    app: (state) => state.app,
    count: (state) => state.count,
  }),
  created() {
    const { barCode } = getUrlPrames();
    this.$store.commit("clearScanInfo");
    if (process.env.TARO_ENV === "h5") {
      this.$store.commit("setScanInfo", { barCode: barCode });
      getOpenId({ path: "/customer/scanBlank" });
    }
  },
};
</script>
