<script setup>
import { getStatusBarHeight, getTitleBarHeight } from "@/utils/system";

const titleName = defineModel("titleName", {
  required: true,
  type: String,
  default: "标题",
});
</script>

<template>
  <view class="layout">
    <view class="navbar">
      <view
        class="statusBar"
        :style="{ height: getStatusBarHeight() + 'px' }"
      ></view>
      <view class="titleBar">
        <view class="title" :style="{ height: getTitleBarHeight() + 'px' }"
          >{{ titleName }}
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
    <view class="fill" :style="{ height: getTitleBarHeight() + 'px' }"></view>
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
      //border: 1rpx solid red;
    }

    .titleBar {
      display: flex;
      align-items: center;

      padding: 0 30rpx;
      height: 100rpx;

      .title {
        font-size: 50rpx;
        font-weight: 700;
        line-height: 100rpx;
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
