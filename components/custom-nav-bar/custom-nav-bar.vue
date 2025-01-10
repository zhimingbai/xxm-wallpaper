<script setup>
// 系统信息
const SYSTEM_INFO = uni.getSystemInfoSync();
const statusBarHeight = ref(SYSTEM_INFO.statusBarHeight);

// 获取胶囊按钮的状态
const MENU_BUTTON = uni.getMenuButtonBoundingClientRect();
const { top, height } = MENU_BUTTON;
const titleBarHeight = ref(height + (top - statusBarHeight.value) * 2);
// 计算标题栏高度
const navbarHeight = () => {
  return titleBarHeight.value + statusBarHeight.value;
};
</script>

<template>
  <view class="layout">
    <view class="navbar">
      <view
        class="statusBar"
        :style="{ height: statusBarHeight + 'px' }"
      ></view>
      <view class="titleBar">
        <view class="title" :style="{ height: titleBarHeight + 'px' }"
          >标题
        </view>
        <view class="search">
          <uni-icons
            type="search"
            color="#888"
            size="18"
            class="set-icon"
          ></uni-icons>
          <text class="set-text">搜索</text>
        </view>
      </view>
    </view>
    <!-- 填充内容 -->
    <view class="fill" :style="{ height: navbarHeight() + 'px' }"></view>
  </view>
</template>

<style lang="scss" scoped>
.layout {
  .navbar {
    width: 100%;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 999;
    background: linear-gradient(to bottom, transparent, #fff 400rpx),
      linear-gradient(to right, #beecd8, #f4e2d8);

    .statusBar {
      border: 1rpx solid red;
    }

    .titleBar {
      display: flex;
      align-items: center;
      padding: 0 30rpx;
      //border: 1px solid green;
      height: 100rpx;

      .title {
        font-size: 22px;
        font-weight: 700;
        color: $text-font-color-1;
      }

      .search {
        width: 220rpx;
        height: 56rpx;
        border-radius: 60rpx;
        background-color: rgba(255, 255, 255, 0.4);
        //border: 1rpx solid #fff;
        margin-left: 30rpx;
        color: #999;
        font-size: 28rpx;
        display: flex;
        align-items: center;

        .set-icon {
          margin-left: 10rpx;
        }

        .set-text {
          padding-left: 15rpx;
        }
      }
    }
  }

  .fill {
  }
}
</style>
