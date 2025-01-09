<script setup>
const selectList1 = [
  { id: 1, name: "我的下载", icon: "download-filled" },
  { id: 2, name: "我的评分", icon: "star-filled" },
  { id: 3, name: "联系客服", icon: "chatboxes-filled" },
];
const selectList2 = [
  { id: 1, name: "订阅更新", icon: "notification-filled" },
  { id: 2, name: "常见问题", icon: "clear" },
];
</script>

<template>
  <view class="userLayout">
    <!--个人信息-->
    <view class="userInfo">
      <view class="avatar">
        <image src="/static/xxmLogo.png" mode="aspectFill"></image>
      </view>
      <view class="ip">127.0.0.1</view>
      <view class="address">来自于：本地</view>
    </view>
    <!--菜单栏-->
    <view class="section">
      <view class="list">
        <view class="row" v-for="item in selectList1" :key="item.id">
          <view class="left">
            <uni-icons
              :type="item.icon"
              size="20"
              color="#2CB28B"
            ></uni-icons>
            <view class="text">{{item.name}}</view>
          </view>
          <view class="right">
            <view class="text">33</view>
            <uni-icons type="right" size="20" color="#aaa"></uni-icons>
          </view>
        </view>
      </view>
    </view>
    <!--菜单栏-->
    <view class="section">
      <view class="list">
        <view class="row" v-for="item in selectList2" :key="item.id">
          <view class="left">
            <uni-icons
              :type="item.icon"
              size="20"
              color="#2CB28B"
            ></uni-icons>
            <view class="text">{{item.name}}</view>
          </view>
          <view class="right">
            <view class="text">33</view>
            <uni-icons type="right" size="20" color="#aaa"></uni-icons>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<style lang="scss" scoped>
.userLayout {
  // 个人信息
  .userInfo {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    padding: 50rpx 0;

    .avatar {
      width: 160rpx;
      height: 160rpx;
      border-radius: 50%;
      overflow: hidden;

      image {
        width: 100%;
        height: 100%;
      }
    }

    .ip {
      font-size: 44rpx;
      color: #333;
      padding: 20rpx 0 50rpx;
    }

    .address {
      font-size: 28rpx;
      color: #aaa;
    }
  }

  // 菜单栏
  .section {
    width: 690rpx;
    margin: 50rpx auto;
    border: 1px solid #eee;
    border-radius: 10rpx;
    box-shadow: 0 0 30rpx rgba(0, 0, 0, 0.01);

    .list {
      .row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 30rpx;
        height: 100rpx;
        border-bottom: 1px solid #eee;

        &:last-child {
          border-bottom: 0;
        }

        .left {
          display: flex;
          align-items: center;

          .text {
            color: #666;
            padding-left: 20rpx;
          }
        }

        .right {
          display: flex;
          align-items: center;

          .text {
            color: #aaa;
            font-size: 28rpx;
          }
        }
      }
    }
  }
}
</style>
