<!--
 * @Author: liuzifan
 * @Date: 2026-02-26 15:19:23
 * @LastEditors: liuzifan
 * @LastEditTime: 2026-03-06 12:21:17
 * @Description: 扫码枪连接页面
 * @FilePath: \crm-cps-h5\packages\terminal\src\views\bluetooth\index.vue
-->
<template>
    <bm-layout title="扫码枪设置" :header="true" :is-bg-color="true" :visible="true" class-name="index-page">
        <view class="container">
            <!-- 按钮组容器 -->
            <view class="btn-group">
                <button class="btn-open" @click="openBluetooth" v-if="!bluetoothInited">重新初始化蓝牙</button>
                <button class="btn-close" @click="closeBluetooth">关闭蓝牙</button>
                <button class="btn-disconnect" @click="disconnectDevice" v-if="connected">断开连接</button>
            </view>
            <!-- 无设备时显示提示 -->
            <view class="no-device" v-if="devicesList.length === 0 && bluetoothInited">
                暂无搜索到的蓝牙设备，请确保设备已开启
            </view>
            <view class="device-list" v-else>
                <view class="device-item" v-for="device in devicesList" :key="device.deviceId"
                    @click="connectDevice(device)">
                    <text>{{ device.name || device.deviceId }}</text>
                    <text v-if="currentConnectedDeviceId === device.deviceId" class="connected-tag">已连接</text>
                </view>
            </view>
            <view class="received-data">{{ receivedData || '等待接收扫码枪数据...' }}</view>
        </view>
    </bm-layout>
</template>

<script>
import bluetoothService from '@/utils/bluetoothService'
import Taro from '@tarojs/taro'
import "./index.scss";

export default {
    data() {
        return {
            devicesList: [], // 组件本地设备列表（同步单例状态）
            connected: false, // 组件本地连接状态
            receivedData: '', // 接收的数据
            bluetoothInited: false,// 蓝牙是否已初始化（用于控制按钮显示和提示）
            currentConnectedId: ''
        }
    },
    mounted() {
        // 1. 第一步：优先同步单例服务的全局状态（关键！）
        this.syncBluetoothState()

        // 2. 第二步：自动初始化蓝牙（替代手动点击“打开蓝牙”）
        this.autoInitBluetooth()

        // 3. 第三步：注册事件监听（实时同步后续状态变化）
        this.registerBluetoothEvents()
    },
    beforeDestroy() {
        // 移除事件监听（防止内存泄漏）
        bluetoothService.off('deviceListChange', this.deviceListChange)
        bluetoothService.off('connected', this.connectedChange)
        bluetoothService.off('disconnected', this.disconnectedChange)
        bluetoothService.off('dataReceived', this.dataReceived)
        bluetoothService.off('toast', this.showToast)
        bluetoothService.off('initSuccess', this.handleInitSuccess)
    },
    computed: {
        // 封装连接的设备ID，使用可选链防止未初始化的情况
        currentConnectedDeviceId() {
            // 即使bluetoothService未初始化，也不会报错（返回undefined）
            return this.currentConnectedId
        }
    },
    methods: {
        // 【关键】同步单例服务的全局状态（已保存的设备列表、连接状态）
        syncBluetoothState() {
            // 同步已搜索到的设备列表
            this.devicesList = bluetoothService.devicesList || []
            // this.devicesList.find(device => {
            //     if (device.name == 'Scanner BLE_D779') {
            //         if (this.connected) {
            //             return;
            //         }
            //         bluetoothService.connectDevice(device)
            //     }
            // })
            // 同步已连接状态（有connectedDeviceId则视为已连接）
            this.connected = !!bluetoothService.connectedDeviceId
            // 同步蓝牙初始化状态
            this.bluetoothInited = !!bluetoothService.connectedDeviceId || bluetoothService.devicesList.length > 0
        },

        // 【关键】自动初始化蓝牙（页面挂载时触发）
        autoInitBluetooth() {
            bluetoothService.openBluetooth()
        },

        // 注册蓝牙事件监听（实时更新状态）
        registerBluetoothEvents() {
            // 设备列表变化（新搜索到设备/设备连接状态更新）
            this.deviceListChange = (list) => {
                this.devicesList = list
                // this.bluetoothInited = true
                // this.devicesList.find(device => {
                //     if (device.name == 'Scanner BLE_D779') {
                //         if (this.connected) {
                //             return;
                //         }
                //         bluetoothService.connectDevice(device)
                //     }
                // })
            }

            // 连接成功
            this.connectedChange = (deviceId) => {
                this.connected = true
                this.bluetoothInited = true
                this.currentConnectedId = deviceId
            }

            // 断开连接
            this.disconnectedChange = () => {
                this.connected = false
                this.currentConnectedId = ''
            }

            // 接收数据
            this.dataReceived = (data) => {
                this.receivedData = data
            }

            // 提示弹窗
            this.showToast = (opts) => {
                Taro.showToast(opts)
            }

            // 蓝牙初始化成功（用于更新状态）
            this.handleInitSuccess = () => {
                this.bluetoothInited = true
            }

            // 绑定事件到单例
            bluetoothService.on('deviceListChange', this.deviceListChange)
            bluetoothService.on('connected', this.connectedChange)
            bluetoothService.on('disconnected', this.disconnectedChange)
            bluetoothService.on('dataReceived', this.dataReceived)
            bluetoothService.on('toast', this.showToast)
            bluetoothService.on('initSuccess', this.handleInitSuccess)
        },

        // 手动重新初始化蓝牙（可选，用于异常场景）
        openBluetooth() {
            bluetoothService.openBluetooth()
        },

        // 关闭蓝牙（清空状态）
        closeBluetooth() {
            bluetoothService.closeBluetooth()
            // 关闭后同步清空组件状态
            this.devicesList = []
            this.connected = false
            this.bluetoothInited = false
            this.currentConnectedId = ''
            this.receivedData = ''
        },

        // 连接设备
        connectDevice(device) {
            if (device.isConnected) return
            bluetoothService.connectDevice(device)
        },

        // 断开连接
        disconnectDevice() {
            bluetoothService.disconnectDevice()
            this.currentConnectedId = ''
        }
    }
}
</script>