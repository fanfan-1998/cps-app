# 使用 GitHub Actions 自动构建 APK

## 已配置完成

✅ GitHub Actions 工作流已创建
✅ 自动构建 Debug 和 Release APK
✅ 自动上传构建产物

---

## 使用方法

### 方法一：自动触发构建

将代码推送到以下分支会自动触发构建：
- `main` 分支 - 构建 Debug 和 Release APK
- `master` 分支 - 构建 Debug 和 Release APK
- `dev` 分支 - 仅构建 Debug APK

```bash
git add .
git commit -m "feat: update code"
git push origin main
```

### 方法二：手动触发构建

1. 访问 GitHub 仓库页面
2. 点击 **Actions** 标签
3. 选择 **Build Android APK** 工作流
4. 点击 **Run workflow** 按钮
5. 选择分支并点击 **Run workflow**

---

## 下载 APK

### 1. 查看构建状态

访问 GitHub 仓库 → **Actions** 标签，查看构建状态

### 2. 下载 APK

1. 点击对应的构建任务
2. 滚动到底部的 **Artifacts** 区域
3. 点击 `app-debug` 或 `app-release` 下载 APK

### 3. APK 文件说明

| 文件名 | 说明 | 保留时间 |
|--------|------|----------|
| app-debug.apk | 测试版本，包含调试信息 | 30 天 |
| app-release.apk | 正式版本，已签名 | 90 天 |

---

## 工作流配置说明

### 构建步骤

1. **Checkout code** - 检出代码
2. **Setup Node.js** - 设置 Node.js 18 环境
3. **Install dependencies** - 安装项目依赖
4. **Build H5 project** - 构建 H5 项目
5. **Setup Java** - 设置 Java 17 环境
6. **Setup Android SDK** - 设置 Android SDK
7. **Build Debug APK** - 构建 Debug 版本 APK
8. **Upload Debug APK** - 上传 Debug APK
9. **Build Release APK** - 构建 Release 版本 APK（仅 main/master 分支）
10. **Upload Release APK** - 上传 Release APK（仅 main/master 分支）

### 触发条件

- **Push 到分支** - 自动触发
- **Pull Request** - 自动触发
- **手动触发** - 在 Actions 页面手动运行

---

## 自定义配置

### 修改触发分支

编辑 `.github/workflows/build-android-apk.yml`：

```yaml
on:
  push:
    branches:
      - main          # 修改为您的主分支
      - develop      # 添加其他分支
```

### 修改 Node.js 版本

```yaml
- name: Setup Node.js
  uses: actions/setup-node@v4
  with:
    node-version: '18'  # 修改为需要的版本
```

### 修改 APK 保留时间

```yaml
- name: Upload Debug APK
  uses: actions/upload-artifact@v4
  with:
    name: app-debug
    path: packages/terminal/android/app/build/outputs/apk/debug/app-debug.apk
    retention-days: 30  # 修改保留天数
```

---

## 常见问题

### Q: 构建失败怎么办？
A: 查看 Actions 日志，检查错误信息。常见原因：
- 依赖安装失败
- 构建脚本错误
- Android SDK 配置问题

### Q: 如何查看构建日志？
A: 在 Actions 页面点击对应的构建任务，查看详细日志

### Q: APK 文件在哪里？
A: 在 Actions 页面的构建任务底部，Artifacts 区域下载

### Q: 如何构建带签名的 Release APK？
A: 需要在 GitHub Secrets 中配置签名信息，参考下方高级配置

---

## 高级配置：签名 Release APK

### 1. 生成签名密钥

```bash
cd packages/terminal/android/app
keytool -genkey -v -keystore my-release-key.keystore -alias sxg-terminal -keyalg RSA -keysize 2048 -validity 10000
```

### 2. 配置 GitHub Secrets

在 GitHub 仓库设置中添加以下 Secrets：

| Secret 名称 | 说明 | 示例值 |
|-------------|------|--------|
| KEYSTORE_FILE | Base64 编码的 keystore 文件 | (见下方) |
| KEYSTORE_PASSWORD | 密钥库密码 | sxg2017 |
| KEY_ALIAS | 密钥别名 | sxg-terminal |
| KEY_PASSWORD | 密钥密码 | sxg2017 |

### 3. 编码 keystore 文件

```bash
cd packages/terminal/android/app
base64 my-release-key.keystore | pbcopy
# 复制输出内容到 GitHub Secrets 的 KEYSTORE_FILE
```

### 4. 更新工作流配置

在工作流中添加签名步骤：

```yaml
- name: Decode keystore
  run: |
    echo "${{ secrets.KEYSTORE_FILE }}" | base64 --decode > packages/terminal/android/app/my-release-key.keystore

- name: Build Release APK
  run: |
    cd packages/terminal/android
    ./gradlew assembleRelease -PKEYSTORE_PASSWORD=${{ secrets.KEYSTORE_PASSWORD }} -PKEY_ALIAS=${{ secrets.KEY_ALIAS }} -PKEY_PASSWORD=${{ secrets.KEY_PASSWORD }}
```

---

## 性能优化

### 加速构建

1. **启用缓存** - 已配置 npm 和 Gradle 缓存
2. **并行构建** - 可以配置多个 job 并行构建
3. **增量构建** - 利用 Gradle 增量构建特性

### 减少构建时间

- 仅在必要时触发构建
- 使用 `workflow_dispatch` 手动触发
- 配置更严格的触发条件

---

## 下一步

1. 将代码推送到 GitHub 仓库
2. 首次推送会自动触发构建
3. 在 Actions 页面查看构建状态
4. 下载构建好的 APK 进行测试

---

## 相关文档

- [GitHub Actions 文档](https://docs.github.com/en/actions)
- [Android 构建指南](./packages/terminal/BUILD_APK_GUIDE.md)
- [APP 打包指南](./packages/terminal/APP_BUILD_GUIDE.md)
