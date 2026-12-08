# 修复记录（已在 index.html 中全部落实）

初版实现中排查到并修复的问题：

1. **粒子角度运算优先级 bug**
   `rand(-opt.spread||-0.6, opt.spread||0.6)` → 当 `spread=0` 或 `undefined` 时产生 `NaN` 角度。
   修复：改为显式 `const spread = opt.spread !== undefined ? opt.spread : 0.6;` 再 `rand(-spread, spread)`。

2. **HIGH 障碍几何与滑铲碰撞盒不匹配**
   初版横梁底部离地 22px，而滑铲盒高 20px，理论可过但判定过紧。
   修复：底部离地改为 **24px**，滑铲盒 20px，站立 40px 必撞 → 语义清晰。

3. **AIR 障碍解法标注错误**
   初版 requirement 标为 `slide`，但空中障碍底部离地 62px，站立跑过即可。
   修复：requirement 改为 `jump`，并调整几何（球底离地 62px）。

4. **坠落平台碰撞顺序错误**
   初版平台判定在"地面吸附"之后执行，导致 `player.onGround` 被地面逻辑覆盖、无法站上平台。
   修复：把平台判定独立成一段，先做水平重叠 + 从上方落下判定，再统一处理落地奖励（`landed` 标志，每帧最多触发一次，避免重复 +15% 能量）。

5. **`o.standing` 未在对象池 reset 中清除**
   平台对象复用时会残留 `standing=true`，导致新平台立刻坠落。
   修复：`obstaclePool` 的 resetFn 中显式 `o.standing = false`。

6. **滑铲中按跳无法起跳**
   初版 `doJump()` 直接 `return`，手感僵硬。
   修复：滑铲中按跳 → 先 `endSlide()` 取消滑铲，再正常起跳。

7. **`player.h` 与碰撞盒不同步**
   初版碰撞盒单独计算，`player.h` 未更新。
   修复：`startSlide()` 设 `player.h = SLIDE_H`，`endSlide()` 恢复 `STAND_H`，`playerBox()` 直接使用 `player.h`。

8. **冲刺计时可能变负**
   修复：`player.dashTimer -= dt; if(player.dashTimer <= 0) player.dashTimer = 0;`

9. **覆盖层与画布对齐**
   初版用 JS 给 overlay 设 `left/top/transform`，与 `#wrap` 的 flex 布局冲突。
   修复：新增 `#stage` 容器（相对定位、尺寸 = 画布 CSS 尺寸），overlay 用 `inset:0` 自动铺满。

10. **`Math.hypot(dx,dy)` 可能为 0 导致除零**
    修复：`const d = Math.hypot(dx, dy) || 1;`
