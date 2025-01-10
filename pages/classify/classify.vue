<script setup>

const titleName = '分类'

</script>

<template>
  <view class="classLayout pageBg">
    <custom-nav-bar v-model:title-name="titleName" ></custom-nav-bar>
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
