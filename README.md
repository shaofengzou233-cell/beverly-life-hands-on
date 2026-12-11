# 比弗利人生 · 亲手上场

独立操作版试玩：https://shaofengzou233-cell.github.io/beverly-life-hands-on/

## 本次玩法

挑选三件装备 → 观察豪宅、选择身份 → 拖动涂甲、点缀、长按照灯、处理来电 → 作品结算 → 划除推广承诺并签名 → 买卖三只独立股票、止损和黑天鹅 → 拼出证据回应 → 四种结局与纪念册。

每屏聚焦一件事，操作区域优先。覆盖率来自实际涂色面积，质量与收入受漏涂、颜色、饰品和涂出边缘影响。装备影响工具租费、擦边成本和证据获取。签署的不实承诺触发退款，现金不足转为待退款。股票显示历史价格、涨跌百分比、持仓成本与已实现盈亏。

## 保留版本

- v24 原源码没有修改。
- v25：https://shaofengzou233-cell.github.io/beverly-life-v25/
- 上一版文字样板：https://shaofengzou233-cell.github.io/beverly-life-prologue/
- 新版使用独立 localStorage 键 beverly-life:hands-on:v1，不迁移或覆盖旧版存档。同一浏览器续玩；不同浏览器可用菜单复制／导入新版存档。

## 开发与验证

无安装依赖。修改 app.js、engine.js、style.css 或 index.source.html 后运行：

```sh
node build.cjs
node tests/game.cjs
node tests/bundle.cjs
python3 -m http.server 4179
```

index.html 内联代码与两张极小场景预览。清晰场景图在后台渐进加载，不阻塞操作。assets/ 保留本地素材。

18 项机制测试覆盖涂甲、装备、退款、股票成本、止损、存档与四种结局；构建测试校验脚本语法、美元字符与作用域。Chrome 390×844 模拟触屏完整走通，美甲实际拖动与长按、三笔签名、止损、证据、结局与刷新续存均验证。320×568 检查布局及底部操作入口。

## 范围

这是用来验证操作是否好玩的独立晚宴样板；完整城市经营、买房、30 天后的长期经营尚未实现。没有账户或云存档。未进行真机微信测试。
