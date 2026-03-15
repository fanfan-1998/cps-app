# 寿仙谷终端 APP 打包指南

## 项目配置已完成

### 已完成的配置

1. ✅ **Capacitor 配置** - 已初始化并配置 Android 平台
2. ✅ **权限配置** - AndroidManifest.xml 已添加相机、定位等权限
3. ✅ **原生API兼容层** - 已创建 `app-native.ts` 兼容微信和APP原生API
4. ✅ **业务代码修改** - 已修改相关文件使用兼容层
5. ✅ **签名配置** - build.gradle 已配置签名信息

### 安装的插件

- `@capacitor/core` - Capacitor 核心
- `@capacitor/android` - Android 平台
- `@capacitor/geolocation` - 定位功能
- `@capacitor/camera` - 相机/图片选择
- `@capacitor-mlkit/barcode-scanning` - 扫码功能

---

## 打包步骤

### 1. 生成签名密钥 (首次需要)

在 Android Studio 中打开终端，执行：

```bash
cd app
keytool -genkey -v -keystore my-release-key.keystore -alias sxg-terminal -keyalg RSA -keysize 2048 -validity 10000
```

或找到 JDK 的 keytool：
```bash
"C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe" -genkey -v -keystore my-release-key.keystore -alias sxg-terminal -keyalg RSA -keysize 2048 -validity 10000
```

按提示输入：
- 密钥库密码: `sxg2017`
- 密钥密码: `sxg2017`
- 其他信息可随意填写

### 2. 构建 H5 并同步

```bash
cd packages/terminal
npm run build:app
```

### 3. 打开 Android Studio

```bash
npm run cap:open:android
```

### 4. 打包 APK

在 Android Studio 中：
1. Build → Generate Signed Bundle / APK
2. 选择 APK
3. 选择密钥库文件: `app/my-release-key.keystore`
4. 输入密钥库密码: `sxg2017`
5. 选择密钥别名: `sxg-terminal`
6. 输入密钥密码: `sxg2017`
7. 选择 release 构建变体
8. 点击 Finish

APK 文件将生成在: `android/app/release/app-release.apk`

---

## 修改 APP 图标

替换以下目录中的图标文件：

```
android/app/src/main/res/
├── mipmap-mdpi/ic_launcher.png          (48x48)
├── mipmap-hdpi/ic_launcher.png          (72x72)
├── mipmap-xhdpi/ic_launcher.png         (96x96)
├── mipmap-xxhdpi/ic_launcher.png        (144x144)
├── mipmap-xxxhdpi/ic_launcher.png       (192x192)
└── mipmap-anydpi-v26/ic_launcher.xml    (自适应图标)
```

---

## 修改启动图

替换以下目录中的 splash.png：

```
android/app/src/main/res/
├── drawable/splash.png                  (默认)
├── drawable-land-mdpi/splash.png        (横屏 320x480)
├── drawable-land-hdpi/splash.png        (横屏 480x800)
├── drawable-land-xhdpi/splash.png       (横屏 720x1280)
├── drawable-land-xxhdpi/splash.png      (横屏 960x1600)
├── drawable-land-xxxhdpi/splash.png     (横屏 1280x1920)
├── drawable-port-mdpi/splash.png        (竖屏 320x480)
├── drawable-port-hdpi/splash.png        (竖屏 480x800)
├── drawable-port-xhdpi/splash.png       (竖屏 720x1280)
├── drawable-port-xxhdpi/splash.png      (竖屏 960x1600)
└── drawable-port-xxxhdpi/splash.png     (竖屏 1280x1920)
```

---

## 常用命令

```bash
# 构建 H5
npm run build:h5

# 同步到 Android
npm run cap:sync

# 打开 Android Studio
npm run cap:open:android

# 构建并同步（一键）
npm run build:app
```

---

## 注意事项

1. **首次安装 APP 时**，需要允许相机和定位权限
2. **扫码功能** 使用 Google ML Kit，需要设备支持
3. **网络请求** 已配置允许明文传输（HTTP）
4. **返回键** 在首页会退出 APP

---

## 问题排查

### 1. 扫码无法使用
- 检查是否已授予相机权限
- 确保设备已安装 Google Play 服务

### 2. 定位无法使用
- 检查是否已授予定位权限
- 确保设备 GPS 已开启

### 3. 网络请求失败
- 检查网络连接
- 确认服务器地址可访问

### 4. 签名错误
- 确保 `my-release-key.keystore` 文件存在于 `android/app/` 目录
- 检查密码是否正确

---

## 技术支持

如有问题，请检查：
1. Capacitor 版本: `npx cap --version`
2. Android SDK 是否正确安装
3. 环境变量是否配置正确
