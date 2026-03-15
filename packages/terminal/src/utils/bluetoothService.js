/*
 * @Author: liuzifan
 * @Date: 2026-03-11 14:33:06
 * @LastEditors: liuzifan
 * @LastEditTime: 2026-03-11 14:34:13
 * @Description: 蓝牙服务类
 * @FilePath: \crm-cps-h5\packages\terminal\src\utils\bluetoothService.js
 */
import Taro from '@tarojs/taro'

class BluetoothService {
    static instance = null
    constructor() {
        if (BluetoothService.instance) {
            return BluetoothService.instance
        }
        BluetoothService.instance = this

        // 蓝牙状态变量
        this.devicesList = []
        this.connectedDeviceId = ''
        this.writeServiceId = ''
        this.writeCharacteristicId = ''
        this.eventBus = this.createEventBus() // 自定义事件总线（适配Vue2）
        // 新增：初始化状态标记（默认未初始化）
        this.isInited = false
        // 新增：添加数据缓冲区
        this.dataBuffer = ''
        // 新增：添加接收超时计时器
        this.dataReceiveTimer = null
        // 新增：设置超时时间（毫秒），根据实际情况调整
        this.dataReceiveTimeout = 300
    }

    // 创建事件总线
    createEventBus() {
        const events = {}
        return {
            on: (name, fn) => {
                if (!events[name]) events[name] = []
                events[name].push(fn)
            },
            off: (name, fn) => {
                if (events[name]) {
                    events[name] = events[name].filter(f => f !== fn)
                }
            },
            emit: (name, data) => {
                if (events[name]) {
                    events[name].forEach(fn => fn(data))
                }
            }
        }
    }

    // 对外暴露事件方法
    on(eventName, callback) {
        this.eventBus.on(eventName, callback)
    }

    off(eventName, callback) {
        this.eventBus.off(eventName, callback)
    }

    // 打开蓝牙
    openBluetooth() {
        const that = this
        // 如果已初始化，直接检查状态（无需重新关闭适配器）
        if (this.isInited) {
            this.checkBluetoothState().then(available => {
                if (available) {
                    that.eventBus.emit('log', '蓝牙已初始化，直接搜索设备')
                    that.searchNearDevice()
                } else {
                    that.eventBus.emit('log', '蓝牙已初始化但不可用，请检查蓝牙状态')
                    that.eventBus.emit('toast', { title: '蓝牙不可用', icon: 'none' })
                }
            })
            return
        }

        // 未初始化时，执行原流程（关闭 -> 检查 -> 初始化）
        this.closeBluetooth().then(() => {
            this.checkBluetoothState().then(available => {
                if (available) {
                    that.eventBus.emit('log', '蓝牙已就绪，开始搜索设备')
                    that.searchNearDevice()
                    that.isInited = true // 就绪状态也标记为已初始化
                } else {
                    that.eventBus.emit('log', '蓝牙未初始化，尝试开启')
                    that.initBluetooth()
                }
            })
        })
    }

    // 关闭蓝牙
    closeBluetooth() {
        const that = this
        return new Promise(resolve => {
            // 停止搜索
            Taro.stopBluetoothDevicesDiscovery({
                success: () => { },
                fail: (err) => that.eventBus.emit('error', '停止搜索失败: ' + err.errMsg)
            })
            // 关闭适配器
            Taro.closeBluetoothAdapter({
                success: () => {
                    that.devicesList = []
                    that.connectedDeviceId = ''
                    that.writeServiceId = ''
                    that.writeCharacteristicId = ''
                    that.eventBus.emit('deviceListChange', that.devicesList)
                    that.eventBus.emit('disconnected')
                    // 关闭后重置初始化状态（下次打开需重新初始化）
                    that.isInited = false
                    resolve()
                },
                fail: (err) => {
                    that.eventBus.emit('error', '关闭适配器失败: ' + err.errMsg)
                    resolve()
                }
            })
        })
    }

    // 初始化蓝牙适配器
    initBluetooth() {
        const that = this
        // 如果已初始化，直接返回（避免重复执行）
        if (this.isInited) return
        Taro.openBluetoothAdapter({
            success: () => {
                that.eventBus.emit('log', '蓝牙适配器初始化成功')
                that.eventBus.emit('initSuccess') // 新增：触发初始化成功事件
                that.searchNearDevice()
                that.watchConnectionState()
                // 初始化成功后标记为“已初始化”
                that.isInited = true
            },
            fail: (err) => {
                that.eventBus.emit('error', '请开启蓝牙')
                that.eventBus.emit('toast', { title: '请开启蓝牙', icon: 'none' })
                that.eventBus.emit('initSuccess') // 即使失败，也标记为“已尝试初始化”
            }
        })
    }

    // 搜索设备
    searchNearDevice() {
        const that = this
        Taro.startBluetoothDevicesDiscovery({
            success: () => {
                that.eventBus.emit('log', '开始搜索设备')
                // 监听新设备
                Taro.onBluetoothDeviceFound(function (res) {
                    const newDevices = res.devices.filter(device =>
                        device.name &&
                        !device.name.includes('未知或不支持的设备') &&
                        !that.devicesList.some(d => d.deviceId === device.deviceId)
                    )
                    if (newDevices.length) {
                        that.devicesList = [...that.devicesList, ...newDevices]
                        that.eventBus.emit('deviceListChange', that.devicesList)
                    }
                })
            },
            fail: (err) => {
                that.eventBus.emit('error', '搜索设备失败: ' + err.errMsg)
            }
        })
    }

    // 监听连接状态
    watchConnectionState() {
        const that = this
        Taro.onBLEConnectionStateChange(function (res) {
            that.eventBus.emit('log', `设备 ${res.deviceId} 连接状态: ${res.connected}`)
            that.connectedDeviceId = res.connected ? res.deviceId : ''
            // 更新设备列表状态
            that.devicesList = that.devicesList.map(item => ({
                ...item,
                isConnected: item.deviceId === res.deviceId ? res.connected : item.isConnected
            }))
            that.eventBus.emit('deviceListChange', that.devicesList)
            // 触发连接/断开事件
            if (res.connected) {
                that.eventBus.emit('connected', res.deviceId)
            } else {
                that.eventBus.emit('disconnected', res.deviceId)
            }
        })
    }

    // 检查蓝牙状态
    checkBluetoothState() {
        return new Promise(resolve => {
            Taro.getBluetoothAdapterState({
                success: (res) => {
                    if (res.adapterState.available) {
                        this.eventBus.emit('initSuccess') // 新增：已初始化则触发
                    }
                    resolve(res.adapterState.available)
                },
                fail: () => resolve(false)
            })
        })
    }

    // 连接设备
    connectDevice(device) {
        const that = this
        return new Promise((resolve, reject) => {
            Taro.stopBluetoothDevicesDiscovery({ success: () => { } })
            Taro.createBLEConnection({
                deviceId: device.deviceId,
                success: () => {
                    that.connectedDeviceId = device.deviceId
                    // 更新设备列表
                    that.devicesList = that.devicesList.map(item => ({
                        ...item,
                        isConnected: item.deviceId === device.deviceId ? true : item.isConnected
                    }))
                    that.eventBus.emit('deviceListChange', that.devicesList)
                    that.eventBus.emit('toast', { title: '连接成功', icon: 'success' })
                    // 获取服务
                    that.getBLEDeviceServices(device.deviceId)
                    resolve()
                },
                fail: (err) => {
                    that.eventBus.emit('error', '连接失败: ' + err.errMsg)
                    that.eventBus.emit('toast', { title: '连接失败', icon: 'none' })
                    reject(err)
                }
            })
        })
    }

    // 获取设备服务
    getBLEDeviceServices(deviceId) {
        const that = this
        Taro.getBLEDeviceServices({
            deviceId,
            success: (res) => {
                const primaryService = res.services.find(s => s.isPrimary)
                if (primaryService) {
                    that.getBLEDeviceCharacteristics(deviceId, primaryService.uuid)
                }
            }
        })
    }

    // 获取特征值
    getBLEDeviceCharacteristics(deviceId, serviceId) {
        const that = this
        Taro.getBLEDeviceCharacteristics({
            deviceId,
            serviceId,
            success: (res) => {
                res.characteristics.forEach(c => {
                    // 记录可写特征值
                    if (c.properties.write) {
                        that.writeServiceId = serviceId
                        that.writeCharacteristicId = c.uuid
                    }
                    // 启用通知
                    if (c.properties.notify || c.properties.indicate) {
                        Taro.notifyBLECharacteristicValueChange({
                            deviceId,
                            serviceId,
                            characteristicId: c.uuid,
                            state: true
                        })
                    }
                })
                that.listenCharacteristicChange()
            }
        })
    }

    // 监听数据接收
    listenCharacteristicChange() {
        const that = this
        Taro.onBLECharacteristicValueChange(function (res) {
            console.log("蓝牙扫码枪收到的原始数据:", res.value);
      
            // 将接收到的数据片段转换为字符串并添加到缓冲区
            const value = that.ab2str(res.value);
            that.dataBuffer += value;
            
            // 清除之前的超时计时器
            if (that.dataReceiveTimer) {
                clearTimeout(that.dataReceiveTimer)
            }
            
            // 设置新的超时计时器
            that.dataReceiveTimer = setTimeout(() => {
                // 检查是否有完整的数据
                if (that.dataBuffer) {
                    // 发送完整的数据
                    that.eventBus.emit('dataReceived', that.dataBuffer)
                    // 清空缓冲区
                    that.dataBuffer = ''
                }
            }, that.dataReceiveTimeout)
        })
    }

    // 发送数据
    sendData(data) {
        const that = this
        if (!this.connectedDeviceId || !this.writeServiceId || !this.writeCharacteristicId) {
            that.eventBus.emit('error', '蓝牙未就绪')
            return Promise.reject(new Error('蓝牙未就绪'))
        }
        const buffer = this.str2ab(data)
        return Taro.writeBLECharacteristicValue({
            deviceId: that.connectedDeviceId,
            serviceId: that.writeServiceId,
            characteristicId: that.writeCharacteristicId,
            value: buffer
        })
    }

    // 断开连接
    disconnectDevice() {
        if (this.connectedDeviceId) {
            Taro.closeBLEConnection({
                deviceId: this.connectedDeviceId,
                success: () => {
                    this.eventBus.emit('toast', { title: '已断开连接', icon: 'none' })
                    this.connectedDeviceId = ''
                }
            })
        }
    }

    // ArrayBuffer转字符串
    ab2str(buffer) {
        const uint8Array = new Uint8Array(buffer)
        let text = ''
        for (let i = 0; i < uint8Array.length; i++) {
            if (uint8Array[i] >= 32 && uint8Array[i] <= 126) {
                text += String.fromCharCode(uint8Array[i])
            }
        }
        return text
    }

    // 字符串转ArrayBuffer
    str2ab(str) {
        const buffer = new ArrayBuffer(str.length)
        const uint8Array = new Uint8Array(buffer)
        for (let i = 0; i < str.length; i++) {
            uint8Array[i] = str.charCodeAt(i)
        }
        return buffer
    }
}

// 导出单例
export default new BluetoothService()