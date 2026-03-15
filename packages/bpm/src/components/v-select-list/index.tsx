// /*
//  * @Author: kasuie
//  * @Date: 2022-09-23 14:01:17
//  * @LastEditors: kasuie
//  * @LastEditTime: 2022-09-26 13:51:28
//  * @Description: 
//  */
// import { Component, Vue, Prop } from "vue-property-decorator";
// import { AtInput, AtIcon, AtTabs, AtTabsPane } from "taro-ui-vue";
// import "./index.scss";
 
// @Component({
//     watch: {
//         config: {
//             deep: true,
//             handler(val, _) {
//                 if( typeof val == "object" ) {
//                     const { columns, multiple, idKey, ...others } = val;
//                     this.columns = columns || [];
//                     this.multiple = multiple;
//                     if(typeof idKey != "undefined" && idKey != this.idKey) {
//                         this.idKey = idKey;
//                         // console.log(this.formatData());
//                         // this.value = this.formatData();
//                     }
//                     console.log(">>>config", val, others);
//                 }
//             },
//             immediate: true
//         },
//         data: {
//             deep: true,
//             handler(val, _) {
//                 this.value = val || [];
//             },
//             immediate: true
//         }
//     }
// })
// export default class SelectList extends Vue {

//    @Prop({
//        default: () => { return [] }
//    }) data: any;

//    @Prop({
//     default: {}
//    }) config: Object;

//    value: any;

//    idKey: any;

//    checkedALL: boolean = false;
 
//    checkedList: Array<any> = []; // 选中数据

//    checkedKeys: Array<any> = [];

//    columns: Array<any> = []; // 列配置

//    multiple: any = null; // 列表选择类型

//    current: number; // tab页

//    search: any = "";

//    handleChange (row: any) {
//     const index = this.checkedKeys.findIndex(v => v == row[this.idKey]);
//     if(index == -1) {
//         this.checkedList.push(row);
//         this.checkedKeys.push(row[this.idKey]);
//     } else {
//         this.checkedList.splice(index, 1);
//         this.checkedKeys.splice(index, 1);
//     }
//     this.$emit('onOk', { 
//         checkedList: this.checkedList,
//         checkedKeys: this.checkedKeys
//      })
//    }

//    formatData () {
//     return this.data.map(v => {
//         return {
//             ...v,
//             _checked: false
//         }
//     });
//    }

//    handleInput (e: any) {
//     console.log(e);
//    }

//    tabsClick (index: number) {
//     this.current = index;
//     console.log(index);
//    }

//    renderListItem (value: any, isHeader?: boolean) {
//     let _class = isHeader ? 'sel-list-header' : '';
//     let _checked = isHeader ? this.checkedALL : (this.checkedKeys.indexOf(value[this.idKey]) != -1);
//     return <div class={`at-row ${_class}`}>
//         {
//             typeof this.multiple == "undefined" ? null
//             :
//             <div class="sel-list-round" onClick={() => this.handleChange(value)}>
//                 <input type="checkbox" checked={_checked} />
//                 <label for="checkbox"></label>
//             </div>
//         }
//         {
//             isHeader
//             ?
//             value.map(v => {
//                 return <div class='at-col'>{ v.title }</div>
//             })
//             :
//             this.columns.map(v => {
//                 return <div class='at-col'>{ value[v.field] }</div>
//             })
//         }
//     </div>
//    }
 
//    render() {
//     const tabList = [{ title: '按用户' }, { title: '按组织' }]
//      return (
//         <AtTabs
//         swipeable={false}
//         current={this.current} 
//         tabList={tabList}>
//             <AtTabsPane current={this.current} index={0} >
//             </AtTabsPane>
//             <AtTabsPane current={this.current} index={1} >
//             </AtTabsPane>
//             <div class="sel-list">
//                 <div class="sel-list-top">
//                     <div class="sel-list-search">
//                         <AtIcon 
//                         value="search" 
//                         size="30" 
//                         color="#999999" />
//                         <AtInput
//                         name="search" 
//                         type="text" 
//                         placeholder="请输入用户名称" 
//                         value={this.search}
//                         onChange={() => this.handleInput}
//                         ></AtInput>
//                     </div>
//                 </div>
//                 <div class="sel-list-content">
//                     {
//                         this.columns && this.columns.length > 0 
//                         ? 
//                         this.renderListItem(this.columns, true)
//                         : 
//                         null
//                     }
//                     {
//                         this.value.map((v: any) => this.renderListItem(v))
//                     }
//                 </div>
//             </div>
//         </AtTabs>
//      );
//    }
// }
 