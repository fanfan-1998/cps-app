import { Capacitor } from '@capacitor/core';
import { Geolocation } from '@capacitor/geolocation';
import { BarcodeScanning, BarcodeFormat } from '@capacitor-mlkit/barcode-scanning';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

const isNative = Capacitor.isNativePlatform();
const platform = Capacitor.getPlatform();

export const appPlatform = {
  isNative,
  isWeapp: typeof wx !== 'undefined' && typeof wx.getAccountInfoSync === 'function',
  isH5: platform === 'web' && !isNative,
  isAndroid: platform === 'android',
  isIOS: platform === 'ios',
};

export const appScanCode = async (options: any = {}) => {
  if (appPlatform.isWeapp) {
    return new Promise((resolve, reject) => {
      wx.scanQRCode({
        needResult: 1,
        success: (res: any) => {
          resolve({ result: res.result || res.resultStr });
        },
        fail: (err: any) => {
          reject(err);
        }
      });
    });
  }

  if (appPlatform.isNative) {
    try {
      const { available } = await BarcodeScanning.isGoogleBarcodeScannerModuleAvailable();
      if (!available) {
        await BarcodeScanning.installGoogleBarcodeScannerModule();
      }
      
      const result = await BarcodeScanning.scan({
        formats: [BarcodeFormat.QR_CODE, BarcodeFormat.EAN_13, BarcodeFormat.EAN_8, BarcodeFormat.CODE_128, BarcodeFormat.CODE_39],
      });
      
      if (result.barcodes && result.barcodes.length > 0) {
        return { result: result.barcodes[0].rawValue };
      }
      return { result: null };
    } catch (error) {
      console.error('扫码失败:', error);
      return { result: null };
    }
  }

  return { result: null };
};

export const appGetLocation = async (options: any = {}) => {
  if (appPlatform.isWeapp) {
    return new Promise((resolve, reject) => {
      wx.getLocation({
        type: options.type || 'wgs84',
        success: (res: any) => {
          resolve({
            latitude: res.latitude,
            longitude: res.longitude,
            accuracy: res.accuracy,
          });
        },
        fail: (err: any) => {
          reject(err);
        }
      });
    });
  }

  if (appPlatform.isNative) {
    const result = await Geolocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 10000,
    });
    
    return {
      latitude: result.coords.latitude,
      longitude: result.coords.longitude,
      accuracy: result.coords.accuracy,
    };
  }

  return null;
};

export const appCloseWindow = () => {
  if (appPlatform.isWeapp) {
    wx.closeWindow();
  } else if (appPlatform.isNative) {
    if (appPlatform.isAndroid) {
      (window as any).AndroidInterface?.exitApp?.();
    }
  }
};

export const appChooseImage = async (options: any = {}) => {
  if (appPlatform.isWeapp) {
    return new Promise((resolve, reject) => {
      wx.chooseImage({
        count: options.count || 1,
        success: (res: any) => {
          resolve({ localIds: res.localIds, tempFilePaths: res.tempFilePaths });
        },
        fail: (err: any) => {
          reject(err);
        }
      });
    });
  }

  if (appPlatform.isNative) {
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Uri,
      source: CameraSource.Prompt,
    });
    return { 
      localIds: [image.webPath],
      tempFilePaths: [image.path],
    };
  }

  return { localIds: [], tempFilePaths: [] };
};

export const appUploadFile = async (options: any) => {
  if (appPlatform.isWeapp) {
    return new Promise((resolve, reject) => {
      wx.uploadFile({
        url: options.url,
        filePath: options.filePath,
        name: options.name || 'file',
        header: options.header || {},
        success: (res: any) => {
          resolve(res);
        },
        fail: (err: any) => {
          reject(err);
        }
      });
    });
  }

  if (appPlatform.isNative) {
    const formData = new FormData();
    const response = await fetch(options.filePath);
    const blob = await response.blob();
    formData.append(options.name || 'file', blob);
    
    const uploadResponse = await fetch(options.url, {
      method: 'POST',
      headers: options.header || {},
      body: formData,
    });
    
    const data = await uploadResponse.text();
    return {
      statusCode: uploadResponse.status,
      data: data,
    };
  }

  throw new Error('不支持的上传方式');
};

export const appGetPrivacySetting = async () => {
  if (appPlatform.isWeapp) {
    return new Promise((resolve, reject) => {
      wx.getPrivacySetting({
        success: (res: any) => {
          resolve(res);
        },
        fail: (err: any) => {
          reject(err);
        }
      });
    });
  }
  
  return { needAuthorization: false, privacyContractName: '' };
};

export default {
  platform: appPlatform,
  scanCode: appScanCode,
  getLocation: appGetLocation,
  closeWindow: appCloseWindow,
  chooseImage: appChooseImage,
  uploadFile: appUploadFile,
  getPrivacySetting: appGetPrivacySetting,
};
