<!--
 * @Author: NeveSto
 * @Date: 2022-11-11 14:42:42
 * @LastEditors: NeveSto
 * @LastEditTime: 2022-11-11 16:36:35
 * @Description: 
-->
<template>
  <div class="qrcode">
    <div id="reader" />
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import { showToast } from "@/utils/util";
import { Html5Qrcode } from "html5-qrcode";
export default {
  created() {
    this.getCameras();
  },
  beforeDestroy() {
    this.stop();
  },
  methods: {
    getCameras() {
      Html5Qrcode.getCameras()
        .then((devices) => {
          if (devices && devices.length) {
            this.html5QrCode = new Html5Qrcode("reader");
            console.log("开始扫码");
            this.start();
          }
        })
        .catch((err) => {
          // handle err
          this.html5QrCode = new Html5Qrcode("reader");
          this.error = "ERROR: 您需要授予相机访问权限";
          this.$emit("err", this.error);
        });
    },
    start() {
      //environment后置 user前置
      this.html5QrCode
        .start(
          { facingMode: "environment" },
          {
            fps: 2,
            qrbox: { width: 250, height: 250 },
          },
          (decodedText, decodedResult) => {
            const scanData = JSON.parse(decodedText);
            const data = Taro.getStorageSync("scanTable") || { scanTable: [] };
            console.log(data, scanData, "scanData");
            const ids = data.scanTable.map((e) => e.id);
            if (!ids.includes(scanData.id)) {
              data.scanTable.push(scanData);
              showToast("扫描成功");
              Taro.navigateBack();
            } else {
              showToast("重复扫码");
            }
            Taro.setStorageSync("scanTable", {
              scanTable: data.scanTable,
            });
          }
        )
        .catch((err) => {
          console.error(err, "err");
        });
    },
    stop() {
      this.html5QrCode
        .stop()
        .then((ignore) => {
          // QR Code scanning is stopped.
          console.log("QR Code scanning stopped.");
        })
        .catch((err) => {
          // Stop failed, handle it.
          console.log("Unable to stop scanning.");
        });
    },
  },
};
</script>

<style lang="scss" scoped>
.qrcode {
  position: relative;
  height: 100vh;
  width: 100%;
  background: rgba($color: #000000, $alpha: 0.48);
}
#reader {
  top: 50%;
  left: 0;
  transform: translateY(-50%);
}
</style>
