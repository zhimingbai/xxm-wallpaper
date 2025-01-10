<script setup>
const titleName = "壁纸";
const goPreview = () => {
  uni.navigateTo({
    url: "/pages/preview/preview",
  });
};
</script>

<template>
  <view class="homeLayout pageBg">
    <!-- 公共头部 -->
    <custom-nav-bar v-model:title-name="titleName"></custom-nav-bar>

    <!--    轮播图-->
    <view class="banner">
      <swiper
        indicator-dots="true"
        indicator-color="rgba(255,255,255,0.5)"
        indicator-active-color="#fff"
        autoplay="true"
        circular="true"
      >
        <swiper-item v-for="item in 3">
          <image src="/common/images/banner1.jpg" mode="aspectFill"></image>
        </swiper-item>
      </swiper>
    </view>
    <!--    公告-->
    <view class="notice">
      <view class="left">
        <uni-icons type="sound-filled" size="30" color="#28b389"></uni-icons>
        <text class="text">公告</text>
      </view>
      <view class="center">
        <swiper
          vertical="true"
          autoplay="true"
          interval="1500"
          duration="300"
          circular="true"
        >
          <swiper-item v-for="item in 4"> 文字内容</swiper-item>
        </swiper>
      </view>
      <view class="right">
        <uni-icons type="right" size="16" color="#333"></uni-icons>
      </view>
    </view>
    <!--    选择部分-->
    <view class="select">
      <!-- 公共标题 -->
      <common-title>
        <template #name>每日推荐</template>
        <template #custom>
          <view class="date">
            <uni-icons type="calendar" size="18" color="#28b389"></uni-icons>
            <view class="text">
              <uni-dateformat :date="Date.now()" format="dd"></uni-dateformat>
              号
            </view>
          </view>
        </template>
      </common-title>
      <!--  滑动-->
      <view class="content">
        <scroll-view scroll-x="true">
          <view class="box" v-for="item in 8" @click="goPreview()">
            <image
              src="/common/images/preview_small.webp"
              mode="aspectFill"
            ></image>
          </view>
        </scroll-view>
      </view>
    </view>

    <!--  专题 -->
    <view class="theme">
      <!-- 公共标题 -->
      <common-title>
        <template #name>专题精选</template>
        <template #custom>
          <navigator url="" class="more">More</navigator>
        </template>
      </common-title>

      <!--  专题内容 -->
      <view class="content">
        <theme-item v-for="item in 8" :is-more="false"></theme-item>
        <theme-item :is-more="true"></theme-item>
      </view>
    </view>
  </view>
</template>

<style lang="scss" scoped>
.homeLayout {
  // 轮播图
  .banner {
    width: 750rpx;
    padding: 30rpx 0;

    swiper {
      width: 750rpx;
      height: 340rpx;

      &-item {
        width: 100%;
        height: 100%;
        padding: 0 30rpx;

        image {
          width: 100%;
          height: 100%;
          border-radius: 10rpx;
        }
      }
    }
  }

  // 公告
  .notice {
    width: 680rpx;
    height: 80rpx;
    background-color: #f9f9f9;
    line-height: 80rpx;
    margin: 0 auto;
    border-radius: 80rpx;
    display: flex;

    .left {
      width: 140rpx;
      display: flex;
      align-items: center;
      justify-content: center;

      .text {
        color: #28b389;
        font-weight: 600;
        font-size: 28rpx;
      }
    }

    .right {
      width: 140rpx;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .center {
      flex: 1;

      swiper {
        height: 100%;

        .swiper-item {
          height: 100%;
          font-size: 30rpx;
          text-align: center;
          color: #666;
          // 文字超出隐藏成...
          overflow: hidden;
          white-space: none;
          text-overflow: ellipsis;
        }
      }
    }
  }

  // 选择部分
  .select {
    padding-top: 50rpx;

    // 日期
    .date {
      color: #28b389;
      display: flex;
      align-items: center;

      .text {
        margin-left: 5rpx;
      }
    }

    // 滑动
    .content {
      width: 720rpx;
      margin-left: 30rpx;
      margin-top: 30rpx;

      scroll-view {
        white-space: nowrap;

        .box {
          width: 200rpx;
          height: 430px;
          display: inline-block;
          margin-right: 15rpx;

          image {
            width: 100%;
            height: 100%;
            border-radius: 12rpx;
          }
        }

        .box:last-child {
          margin-right: 30rpx;
        }
      }
    }
  }

  // 主题
  .theme {
    padding: 50rpx 0;

    .more {
      font-size: 32rpx;
      color: #888;
    }

    // 专题内容
    .content {
      margin-top: 30rpx;
      padding: 0 30rpx;
      display: grid;
      gap: 15rpx;
      grid-template-columns: repeat(3, 1fr);
    }
  }
}
</style>
