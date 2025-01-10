// 系统信息
const SYSTEM_INFO = uni.getSystemInfoSync();
const getStatusBarHeight = () => SYSTEM_INFO.statusBarHeight || 20;

const getTitleBarHeight = () => {
  // 微信小程序中，标题栏高度取决于是否存在菜单按钮
  if (uni.getMenuButtonBoundingClientRect) {
    const { top, height } = uni.getMenuButtonBoundingClientRect();
    return height + (top - getStatusBarHeight()) * 2;
  } else {
    return 50;
  }
};

export { getStatusBarHeight, getTitleBarHeight };
