<script setup></script>

<template>
  <view class="classLayout pageBg">
    <view class="classify">
      <theme-item :is-more="false" v-for="(item) in 15" ></theme-item>
    </view>
  </view>
</template>

<style lang="scss" scoped>
.classify {
  padding: 30rpx;
  display: grid;
  grid-template-columns: repeat(3, 1fr);

}
</style>
