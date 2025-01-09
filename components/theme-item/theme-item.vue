<script setup>
const isMore = defineModel("isMore", { required: true, default: false });
</script>

<template>
  <view class="theme-item">
    <navigator url="/pages/classList/classList" class="box" v-if="!isMore" >
      <image
        src="/common/images/classify1.jpg"
        mode="aspectFill"
        class="pic"
      ></image>
      <view class="mask">明星</view>
      <view class="tab">3天前更新</view>
    </navigator>

    <!-- 其他另一个样式 -->
    <navigator url="/pages/classify/classify" open-type="reLaunch" class="box more" id="more"  v-else>
      <image
        src="/common/images/more.jpg"
        mode="aspectFill"
        class="pic"
      ></image>
      <view class="mask">
        <uni-icons type="more-filled" size="34" color="#fff"></uni-icons>
        <view class="text">更多</view>
      </view>
    </navigator>
  </view>
</template>

<style lang="scss" scoped>
.theme-item {
  .box {
    height: 340rpx;
    border-radius: 10rpx;
    overflow: hidden;
    position: relative;

    .pic {
      width: 100%;
      height: 100%;
    }

    // 下边标签
    .mask {
      position: absolute;
      width: 100%;
      height: 70rpx;
      bottom: 0;
      left: 0;
      color: white;
      display: flex;
      justify-content: center;
      align-items: center;
      // 磨砂玻璃效果
      background: rgba(0, 0, 0, 0.2);
      backdrop-filter: blur(20rpx);
      font-weight: 600;
    }

    // 时间标签
    .tab {
      position: absolute;
      top: 0;
      left: 0;
      background-color: rgba(250, 129, 90, 0.7);
      backdrop-filter: blur(20rpx);
      color: #fff;
      font-size: 22rpx;
      font-weight: 600;
      padding: 6rpx 14rpx;
      -moz-border-radius-bottomright: 10rpx;
      transform: scale(0.8);
      transform-origin: left top;
    }
  }

  #more {
    .mask {
      width: 100%;
      height: 100%;
      flex-direction: column;
    }

    .text {
      font-size: 28rpx;
    }
  }
}
</style>
