var QQMapWX  = require('./qqmap-wx-jssdk.min.js')
const { AtModal } = require("taro-ui-vue");
//解决开发环境和体验环节频繁调用定位时会返回fail,当抛出错误时，返回缓存的定位(https://developers.weixin.qq.com/community/develop/doc/000aee91a98d206bc6dbe722b51801)
let casheLocation = {}; 


  this.qqMap = new QQMapWX({
    key: "UUBBZ-XQKLV-5VOP6-UE7DM-6ABQV-NQBRH",
  });

  // 获取当前位置经纬度
  this.getLocation = () => {
    var promise = new Promise((resolve, reject) => {
      wx.getLocation({
        type: 'gcj02',
        altitude: true,
        //定位成功，更新定位结果      
        success: (res) => {
          casheLocation = res;
          wx.hideLoading();
          resolve(res)
        }, //定位失败回调      
        fail: (err) => {
          wx.hideLoading()
          console.log('err',err);
          if(err.errMsg == 'getLocation:fail auth deny'){
            wx.showModal({
              tilte:'',
              content:'请允许小程序获取您的定位，以便进行拜访，签到，签退等操作',
              confirmText:'授权',
              success: function(res) {
                if(res.confirm){
                  wx.openSetting({
                    success: async function(authRes) {
                      if(authRes['authSetting']['scope.userLocation']){ //授权成功
                        wx.onLocationChange ({
                          type: 'gcj02',
                          altitude: true,
                          //定位成功，更新定位结果      
                          success: (res) => {
                            casheLocation = res;
                            wx.hideLoading();
                            resolve(res)
                          }, //定位失败回调 
                          fail: (err) => {
                            wx.showToast({
                              title: '定位失败，请退出小程序重试',
                              icon: 'none'
                            })
                          }
                        })   
                      } else { //用户还是未授权地理位置
                        wx.showToast({
                          'title':'您未授权地理位置权限，请返回上一级页面或退出小程序重试',
                          'icon':'none'
                        })
                        reject()
                      }
                    }
                  })
                } else { //用户点击取消
                  wx.showToast({
                    'title':'您未授权地理位置权限，请返回上一级页面或退出小程序重试',
                    'icon':'none'
                  })
                  reject()
                }
              },
            })
            return;
          }
          
          if(casheLocation.latitude && casheLocation.longitude){
            resolve(casheLocation)
          } else {
            reject(err)
          }
        }
      })
    })
    return promise
  }
  // 经纬度转换成地址
  this.reverseGeocoder = (latitude, longitude) => {
    var promise = new Promise((resolve, reject) => {
      // 调用接口
      this.qqMap.reverseGeocoder({
        location: {
          latitude: latitude,
          longitude: longitude
        },
        success: (res)=>{
          resolve(res)
        },
        fail: (err) => {
          reject(err)
        },
      })
    })
    return promise
  }

  // 验证是否地址授权
  this.checkLocation = () => {
    if(!this.data.longitude && !this.data.latitude){
      wx.getSetting({
        success: (res) => {
          if(res.authSetting['scope.userLocation'] === false){
            Taro.AtModal({
              title:'提示',
              content:'需要获取您的地理位置，是否允许？',
              cancelText:	'不允许'	,
              closeOnClickOverlay:true,
              confirmText:'允许',
              isOpened:true,
            })
            Dialog.alert({
              title: '提示',
              message: '需要获取您的地理位置，是否允许？',
              showConfirmButton: true,
              showCancelButton: true,
              confirmButtonText: '允许',
              cancelButtonText: '不允许'
            }).then(() => {
              // 点击确定按钮
              wx.openSetting()
            }).catch(()=>{});
          }else{
            Dialog.alert({
              title: '提示',
              message: '请重试或者检查手机GPS位置服务是否打开',
              showConfirmButton: true,
            }).then(() => {}).catch(()=>{});
            // showToast('请重试或者检查手机GPS位置服务是否打开')
          }
        },
      })
      return false
    }
    return true
  }


module.exports = {
  init: init
};
// export default init