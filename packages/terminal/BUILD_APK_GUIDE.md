# 构建测试 APK 指南

## 当前状态

✅ H5 项目已构建完成
✅ 已同步到 Android 项目
❌ 需要安装 Java JDK 才能构建 APK

---

## 方法一：使用 Android Studio 构建（推荐）

### 1. 打开 Android Studio 项目

```bash
cd packages/terminal
npm run cap:open:android
```

### 2. 在 Android Studio 中构建

1. 等待 Gradle 同步完成
2. 点击菜单：**Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
3. 等待构建完成
4. 构建完成后，点击右下角的 **locate** 链接查看 APK 文件

APK 文件位置：`android/app/build/outputs/apk/debug/app-debug.apk`

---

## 方法二：命令行构建（需要安装 Java JDK）

### 1. 安装 Java JDK

下载并安装 Java JDK 17 或更高版本：
- 官方下载：https://adoptium.net/
- 或使用：https://www.oracle.com/java/technologies/downloads/

### 2. 配置环境变量

设置系统环境变量：
- `JAVA_HOME` = `C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot` (根据实际安装路径)
- 在 `Path` 中添加：`%JAVA_HOME%\bin`

### 3. 验证安装

```bash
java -version
```

### 4. 构建 APK

```bash
cd packages/terminal/android
gradlew.bat assembleDebug
```

APK 文件位置：`android/app/build/outputs/apk/debug/app-debug.apk`

---

## 方法三：使用在线构建服务

如果不想安装 Java，可以使用在线构建服务：
- GitHub Actions（需要推送到 GitHub）
- AppCenter
- 其他 CI/CD 服务

---

## 已完成的准备工作

- ✅ H5 项目已构建
- ✅ Android 项目已同步
- ✅ 所有依赖已安装
- ✅ 权限配置完成
- ✅ 签名配置完成

---

## 测试 APK 安装

构建完成后：

1. 将 APK 文件传输到 Android 设备
2. 在设备上启用"允许安装未知来源应用"
3. 点击 APK 文件进行安装
4. 首次打开时需要授予相机和定位权限

---

## 常见问题

### Q: 构建失败提示找不到 Java
A: 需要安装 Java JDK 并配置环境变量，或使用 Android Studio 构建

### Q: 构建时间很长
A: 首次构建需要下载依赖，后续构建会快很多

### Q: APK 文件太大
A: Debug APK 包含调试信息，Release APK 会小很多

---

## 下一步

测试 APK 无问题后，可以构建正式版 Release APK：

1. 生成签名密钥（参考 APP_BUILD_GUIDE.md）
2. 在 Android Studio 中：**Build** → **Generate Signed Bundle / APK**
3. 选择 APK → Release
4. 输入签名密码
