# 本地打包 APK 完整指南

## 当前状态

✅ H5 项目已构建完成
✅ 已同步到 Android 项目
❌ 需要安装 Android Studio 才能构建 APK

---

## 方法一：安装 Android Studio 构建（推荐）

### 1. 下载并安装 Android Studio

访问官网下载：https://developer.android.com/studio

选择适合 Windows 的版本下载并安装。

### 2. 安装 Android SDK

安装 Android Studio 时会自动安装：
- Android SDK
- Android SDK Platform-Tools
- Android SDK Build-Tools

确保安装以下组件：
- Android 13 (API 33) 或更高版本
- Android SDK Build-Tools 33.0.0 或更高版本

### 3. 配置环境变量

设置以下环境变量：

| 变量名 | 变量值 |
|---------|---------|
| ANDROID_HOME | C:\Users\你的用户名\AppData\Local\Android\Sdk |
| ANDROID_SDK_ROOT | C:\Users\你的用户名\AppData\Local\Android\Sdk |
| Path | 添加 %ANDROID_HOME%\platform-tools 和 %ANDROID_HOME%\emulator |

### 4. 打开项目并构建

```bash
cd packages/terminal
npm run cap:open:android
```

在 Android Studio 中：
1. 等待 Gradle 同步完成
2. 点击菜单：**Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
3. 等待构建完成
4. 点击右下角的 **locate** 链接查看 APK 文件

APK 文件位置：`android/app/build/outputs/apk/debug/app-debug.apk`

---

## 方法二：使用命令行构建（需要安装 JDK）

### 1. 安装 Java JDK

下载并安装 Java JDK 17 或更高版本：
- Eclipse Temurin：https://adoptium.net/
- Oracle JDK：https://www.oracle.com/java/technologies/downloads/

### 2. 配置 Java 环境变量

设置以下环境变量：

| 变量名 | 变量值 |
|---------|---------|
| JAVA_HOME | C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot |
| Path | 添加 %JAVA_HOME%\bin |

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

## 方法三：使用在线构建服务（无需本地安装）

### 1. 推送到 GitHub

```bash
# 添加远程仓库
git remote add origin https://github.com/你的用户名/仓库名.git

# 推送代码
git push -u origin main
```

### 2. 触发构建

推送代码后会自动触发 GitHub Actions 构建，或者：
1. 访问 GitHub 仓库 → Actions 标签
2. 选择 **Build Android APK** 工作流
3. 点击 **Run workflow** 手动触发

### 3. 下载 APK

构建完成后在 Actions 页面下载 APK 文件。

---

## 方法四：使用云构建平台

### 1. AppCenter

访问：https://appcenter.ms/

1. 注册并登录
2. 创建新应用
3. 连接 GitHub 仓库
4. 配置构建分支
5. 开始构建

### 2. Codemagic

访问：https://codemagic.io/

1. 注册并登录
2. 连接 GitHub 仓库
3. 配置构建流程
4. 开始构建

### 3. Bitrise

访问：https://www.bitrise.io/

1. 注册并登录
2. 连接 GitHub 仓库
3. 配置构建工作流
4. 开始构建

---

## 快速对比

| 方法 | 优点 | 缺点 | 适用场景 |
|------|------|------|----------|
| Android Studio | 功能完整，调试方便 | 需要下载安装（约 1GB） | 日常开发，需要调试 |
| 命令行构建 | 快速简单 | 需要安装 JDK | 快速构建测试 |
| GitHub Actions | 无需本地环境，自动构建 | 需要推送到 GitHub | CI/CD，团队协作 |
| 云构建平台 | 功能强大，无需配置 | 可能有使用限制 | 企业级项目 |

---

## 推荐方案

### 如果您是开发者
推荐使用 **Android Studio**，功能最完整，支持调试和热重载。

### 如果只是想快速测试
推荐使用 **GitHub Actions**，无需安装任何工具，推送代码即可构建。

### 如果需要频繁构建
推荐使用 **命令行构建**，安装 JDK 后可以快速构建。

---

## 常见问题

### Q: 构建失败提示找不到 Android SDK
A: 需要安装 Android Studio 或配置 ANDROID_HOME 环境变量

### Q: 构建时间很长
A: 首次构建需要下载依赖，后续构建会快很多

### Q: APK 文件太大
A: Debug APK 包含调试信息，Release APK 会小很多

### Q: 不想安装 Android Studio 怎么办
A: 使用 GitHub Actions 或其他云构建平台

---

## 下一步

选择一种方法开始构建：

1. **安装 Android Studio** - 功能最完整
2. **使用 GitHub Actions** - 无需本地安装
3. **使用云构建平台** - 企业级方案

---

## 相关文档

- [Android Studio 下载](https://developer.android.com/studio)
- [Java JDK 下载](https://adoptium.net/)
- [GitHub Actions 指南](../../GITHUB_ACTIONS_GUIDE.md)
- [APP 打包指南](./APP_BUILD_GUIDE.md)
