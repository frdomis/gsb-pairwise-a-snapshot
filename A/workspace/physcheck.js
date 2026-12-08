// 物理参数校验：跳跃高度、滞空时间、水平覆盖距离
const G = 0.62, V = -8.6, CUT = 0.42, MAXS = 13.5;

function simulate(holdFrames, speed) {
  let y = 0, vy = V, minY = 0, frames = 0, cut = false;
  while (true) {
    if (frames >= holdFrames && vy < 0 && !cut) { vy *= CUT; cut = true; }
    vy = Math.min(vy + G, MAXS);
    y += vy;
    frames++;
    minY = Math.min(minY, y);
    if (y >= 0) break;
    if (frames > 500) break;
  }
  return { height: +(-minY).toFixed(1), airFrames: frames, horiz: +(frames * speed).toFixed(0) };
}
console.log('满跳(长按) :', simulate(999, 3.4));
console.log('短按1帧    :', simulate(1, 3.4));
console.log('短按4帧    :', simulate(4, 3.4));
console.log('短按8帧    :', simulate(8, 3.4));
console.log('满跳@maxSpd:', simulate(999, 8.2));
console.log('短按@maxSpd:', simulate(4, 8.2));
console.log('理论滞空帧:', (2 * 8.6 / 0.62).toFixed(1), ' 满跳高度:', (8.6 * 8.6 / (2 * 0.62)).toFixed(1));
