<script setup>
import { getStatusBarHeight } from "@/utils/system";

// 全局变量
const maskState = ref(true);
// 信息弹窗
const infoPopup = ref(null);
// 评分弹窗
const scorePopup = ref(null);
// 评分
const userScore = ref(0);

// 点击图片显示遮罩层
const maskChange = () => {
  maskState.value = !maskState.value;
};
// 点击信息按钮弹出信息弹窗
const clickInfo = () => {
  infoPopup.value.open();
};
// 关闭信息弹窗
const clickInfoClose = () => {
  infoPopup.value.close();
};
// 打开评分弹窗
const clickScore = () => {
  scorePopup.value.open();
};
// 关闭评分弹窗
const clickScoreClose = () => {
  scorePopup.value.close();
};
// 提交评分
const submitScore = () => {
  // TODO: 提交评分, 发送请求
  console.log("评分");
};

// 返回上一页
const goBack=()=>{
  uni.navigateBack();
}
</script>

<template>
  <view class="preview">
    <swiper circular="true">
      <swiper-item v-for="item in 5">
        <image
          src="/common/images/preview1.jpg"
          mode="aspectFill"
          @click="maskChange"
        ></image>
      </swiper-item>
    </swiper>

    <!-- 遮罩层 -->
    <view class="mask" v-if="maskState">
      <view class="goBack" :style="{ top: getStatusBarHeight() + 'px' }">
        <uni-icons type="back" color="#fff" size="30" @click="goBack" ></uni-icons>
      </view>
      <view class="count">3 / 11</view>
      <view class="time">
        <uni-dateformat :date="new Date()" format="hh:mm"></uni-dateformat>
      </view>
      <view class="date">
        <uni-dateformat :date="new Date()" format="MM月/dd日"></uni-dateformat>
      </view>
      <view class="footer">
        <view class="box" @click="clickInfo">
          <uni-icons type="info" size="23"></uni-icons>
          <view class="text">信息</view>
        </view>
        <!-- TODO: 评分功能 -->
        <view class="box" @click="clickScore">
          <uni-icons type="star" size="23"></uni-icons>
          <view class="text">5分</view>
        </view>
        <view class="box">
          <uni-icons type="download" size="23"></uni-icons>
          <view class="text">下载</view>
        </view>
      </view>
    </view>

    <!-- 图片信息弹窗 -->
    <uni-popup ref="infoPopup" type="bottom">
      <view class="infoPopup">
        <!-- 弹窗标题-->
        <view class="popHeader">
          <view></view>
          <view class="title">壁纸信息</view>
          <view class="close" @click="clickInfoClose">
            <uni-icons type="close" size="23" color="#999"></uni-icons>
          </view>
        </view>
        <!-- 弹窗内容-->
        <scroll-view scroll-y="true">
          <view class="content">
            <!-- 图片信息 -->
            <view class="row">
              <view class="label">壁纸ID：</view>
              <text selectable="true" class="value">123123123412312</text>
            </view>
            <!--图片分类-->
            <view class="row">
              <view class="label">分类：</view>
              <text selectable="true" class="value class">明星美女</text>
            </view>
            <!--图片评分-->
            <view class="row">
              <view class="label">评分:</view>
              <text selectable="true" class="value">
                <view class="roteBox">
                  <uni-rate
                    readonly="true"
                    touchable="true"
                    value="5"
                    size="16"
                  ></uni-rate>
                  <view class="score">5分</view>
                </view>
              </text>
            </view>
            <!--图片摘要-->
            <view class="row">
              <view class="label">摘要:</view>
              <text selectable="true" class="value"
                >lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </text>
            </view>
            <!--图片标签-->
            <view class="row">
              <view class="label">标签：</view>
              <text selectable="true" class="value">
                <view class="tabs">
                  <view class="tab" v-for="item in 3">标签名</view>
                </view>
              </text>
            </view>
            <view class="copyright">
              声明：本图片来用户投稿，非商业使用，用于免
              费学习交流，如侵犯了您的权益，您可以拷贝壁纸ID举报至平台，邮箱12345678@qq.com，管理将删除侵权壁
              纸，维护您的权益。
            </view>
          </view>
        </scroll-view>
      </view>
    </uni-popup>

    <!-- 评分弹窗 -->
    <uni-popup ref="scorePopup" type="center">
      <view class="scorePopup">
        <!-- 弹窗标题-->
        <view class="popHeader">
          <view></view>
          <view class="title">壁纸信息</view>
          <view class="close" @click="clickScoreClose">
            <uni-icons type="close" size="23" color="#999"></uni-icons>
          </view>
        </view>
        <!-- 弹窗内容-->
        <view class="content">
          <uni-rate v-model="userScore" allow-half="true"></uni-rate>
          <text class="text">{{ userScore }}分</text>
        </view>
        <!-- 弹窗底部-->
        <view class="footer">
          <button
            @click="submitScore"
            :disabled="!userScore"
            type="default"
            size="mini"
            class="set-uni-icons"
          >
            确认评分
          </button>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<style lang="scss" scoped>
.preview {
  width: 100%;
  height: 100vh;
  position: relative;

  // 图片轮播样式
  swiper {
    width: 100%;
    height: 100%;

    image {
      width: 100%;
      height: 100%;
    }
  }

  // 遮罩层样式
  .mask {
    & > view {
      position: absolute;
      left: 0;
      right: 0;
      margin: auto;
      color: #fff;
      width: fit-content;
    }

    .goBack {
      width: 50rpx;
      height: 50rpx;
      padding: 20rpx;
      background-color: rgba(0, 0, 0, 0.5);
      left: 30rpx;
      margin-left: 0;
      border-radius: 10rpx;
      top: 50rpx;
      backdrop-filter: blur(10rpx);
      border: 1px solid rgba(255, 255, 255, 0.3);
      display: flex;
      justify-content: center;
      align-items: center;
      position: absolute;
    }

    .count {
      top: 10vh;
      background: rgba(0, 0, 0, 0.3);
      font-size: 28rpx;
      border-radius: 40rpx;
      padding: 8rpx 28rpx;
      backdrop-filter: blur(10rpx);
    }

    .time {
      font-size: 140rpx;
      top: calc(10vh + 80rpx);
      line-height: 1em;
      text-shadow: 0 4rpx rgba(0, 0, 0, 0.3);
    }

    .date {
      font-size: 34rpx;
      top: calc(10vh + 230rpx);
      text-shadow: 0 2rpx rgba(0, 0, 0, 0.3);
    }

    .footer {
      background-color: rgba(255, 255, 255, 0.8);
      bottom: 10vh;
      width: 65vw;
      height: 120rpx;
      border-radius: 120rpx;
      color: #000;
      display: flex;
      justify-content: space-around;
      align-items: center;
      position: absolute;
      box-shadow: 0 4rpx 0 rgba(0, 0, 0, 0.1);
      backdrop-filter: blur(20rpx);

      .box {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 2rpx 12rpx;

        .text {
          font-size: 26rpx;
          color: $text-font-color-2;
        }
      }
    }
  }

  // 弹窗样式
  .infoPopup {
    background-color: #fff;
    padding: 30rpx;
    border-radius: 30rpx 30rpx 0 0;
    overflow: hidden;

    .popHeader {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .title {
        color: $text-font-color-2;
        font-size: 26rpx;
      }

      .close {
        padding: 8rpx;
      }
    }

    scroll-view {
      max-height: 40vh;

      .content {
        .row {
          display: flex;
          align-items: center;
          padding: 16rpx 0;
          font-size: 32rpx;
          line-height: 1.7em;

          .label {
            color: $text-font-color-3;
            width: 140rpx;
            //text-align: right;
            font-size: 30rpx;
          }

          .value {
            flex: 1;
            width: 0;

            .roteBox {
              display: flex;
              align-items: center;

              .score {
                padding-left: 20rpx;
                font-size: 26rpx;
                color: $text-font-color-2;
              }
            }

            .tabs {
              display: flex;
              flex-wrap: wrap;

              .tab {
                border: 1px solid $brand-theme-color;
                color: $brand-theme-color;
                font-size: 22rpx;
                padding: 10rpx 30rpx;
                border-radius: 40rpx;
                line-height: 1em;
                margin: 0 10rpx 10rpx 0;
              }
            }
          }

          .class {
            color: $brand-theme-color;
          }
        }

        .copyright {
          font-size: 28rpx;
          padding: 20rpx;
          background-color: #f6f6f6;
          color: #666;
          border-radius: 10rpx;
          margin: 20rpx 0;
          line-height: 1.6em;
        }
      }
    }
  }

  // 评分弹窗样式
  .scorePopup {
    background-color: #fff;
    padding: 30rpx;
    width: 70vw;
    border-radius: 30rpx;

    .popHeader {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .title {
        color: $text-font-color-2;
        font-size: 26rpx;
      }

      .close {
        padding: 8rpx;
      }
    }

    .content {
      padding: 30rpx 0;
      display: flex;
      justify-content: center;
      align-items: center;

      .text {
        color: #ffca3e;
        padding-left: 10rpx;
        width: 80rpx;
        line-height: 1em;
        text-align: right;
      }
    }

    .footer {
      padding: 10rpx 0;
      display: flex;
      justify-content: center;
      align-items: center;

      .set-uni-icons {
        border: 1px solid #6c6c6c;
        border-radius: 10rpx;
        padding: 10rpx 20rpx;
      }
    }
  }
}
</style>
