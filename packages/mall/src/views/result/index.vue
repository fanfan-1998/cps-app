<!--
 * @Author: yuanshengsong
 * @Date: 2021-09-14 16:50:37
 * @LastEditTime: 2021-12-06 10:33:32
 * @LastEditors: liyang
 * @Description: 兑换结果
-->
<template>
    <div class="result-container">
        <div class="content">
            <img :src="img" alt="">
            <div class="line">
                <div class="line-one">
                    恭喜您兑换成功
                </div>
                <div class="line-two">
                    兑换商品预计10-15天内发货，请注意查收
                </div>                
            </div>
        </div>
        <div class="bottom">
            <view class="button" @tap="goPage">返回首页</view>
        </div>
    </div>
</template>
<script>
const img = require('../../assets/images/success.png')
import Taro from "@tarojs/taro";
import './index.scss'
export default {
    name:'result',
    data(){
        return{
            img,
        }
    },
    methods:{
        // 返回首页
        goPage(){
            Taro.reLaunch({
                url:'pages/index/index'
            })
        }
    }
}
</script>