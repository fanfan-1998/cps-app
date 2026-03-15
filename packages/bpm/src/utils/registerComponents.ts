/*
 * @Author: yangzhang
 * @Date: 2022-09-29 17:16:43
 * @LastEditors: yangzhang
 * @LastEditTime: 2022-09-30 09:28:34
 * @Descripttion:注册所有要使用工作流的表单文件
 */



class Micro {

  /** 全局页面内嵌组件 */
  static components: Record<string,any> = {
    "bpm-form": {},
  };

  static instance =
    typeof window !== "undefined" && window.micro ? window.micro : null;

  static getInstance = function () {
    if (Micro.instance === null) {
      Micro.instance = new Micro();
      return Micro.instance;
    } else {
      return Micro.instance;
    }
  };

  //注册工作流表单组件
  static registerBpmnFormComponent(options:Record<string,any>) {
    let { name, components }= options;
    Micro.components["bpm-form"][name] = components;
  }

  //获取工作流表单组件
  getBpmnFormComponent(name: string) {
    if (Micro.components["bpm-form"][name]) {
      return Micro.components["bpm-form"][name];
    }
    return null;
  }

  //获取动态组件
  getAsyncBpmFormComponent(name: string) {
    return (reject) => {
      let component = this.getBpmnFormComponent(name);
      if (component) {
        reject(component);
      }
    };
  }

  //全局读取工作流文件，然后循环注册
  getBpmnForm(){
    //读取views文件夹下的注册bpm表单文件
    const componentsContext = require.context('@/views', true, /register_bpm.js$/);
    componentsContext.keys().forEach((component) => {
      // console.log(params);
      const componentConfig = componentsContext(component).default;
      Micro.registerBpmnFormComponent(componentConfig)
    })
  }

}

const micro = Micro.getInstance();

if (typeof window !== "undefined") {
  // console.log("micro2>>>", micro);
  window.micro = micro;
  micro.getBpmnForm();
}
export {micro,Micro}











