<!--
 * @Author: kasuie
 * @Date: 2022-09-26 13:56:38
 * @LastEditors: kasuie
 * @LastEditTime: 2022-10-14 18:53:32
 * @Description: 选择人的列表
-->
<template>
  <div class="sel">
    <!-- <AtTabs
        class="sel-tabs"
        :swipeable='false'
        :current='current'
        :tabList="[{ title: '按用户' }, { title: '按组织' }]"
        :onClick="tabsClick">
            <AtTabsPane :current='current' :index='0' >
            </AtTabsPane>
            <AtTabsPane :current='current' :index='1' >
            </AtTabsPane>
        </AtTabs> -->
    <div class="sel-list">
      <div class="sel-list-top">
        <div class="sel-list-search-v2">
          <div class="sel-list-search-left">
            <AtIcon
              value="search"
              size="30"
              :on-click="handleInput"
              color="#999999"
            />
            <AtInput
              name="search"
              type="text"
              :on-change="searchChange"
              :placeholder="`请输入${current == 0 ? '用户' : '组织'}编码`"
              :value="search"
            />
            <p @click="handleInput">
              搜索
            </p>
          </div>
          <div
            class="sel-list-filter"
            @click="showDrawer('drawerFilter')"
          >
            <img src="@/assets/images/schedule/top-icon.png">
          </div>
          <!-- <AtDrawer
            :show="drawerFilter"
            right
            mask
            :on-close="() => this.drawerFilter = false"
          > 
            <filter-drawer 
              :default-params="params"
              @close="() => this.drawerFilter = false"
              @filter="filterSubmit"
            />
          </AtDrawer> -->
          <AtFloatLayout
            :is-opened="drawerFilter"
            title="按条件筛选"
            :on-close="() => this.drawerFilter = false"
          > 
            <filter-drawer 
              :default-params="params"
              @close="() => this.drawerFilter = false"
              @filter="filterSubmit"
            />
          </AtFloatLayout>
        </div>
        <div
          v-show="showChecked && checkedKeys.length > 0"
          class="sel-list-checked"
        >
          <span>已选中：</span>
          <AtTag
            v-for="item,index in checkedList.slice(0,4)"
            :key="index"
            :active="true"
            size="small"
            type="primary"
            circle
          >
            {{ item.userName }}
          </AtTag>
          <span v-show="checkedKeys.length > 3">查看全部</span>
          <AtDrawer
            :show="drawerShow"
            right
            mask
            :on-close="() => this.drawerShow = false"
          />
        </div>
      </div>
      <div class="sel-list-content">
        <div
          v-if="this.columns && this.columns.length > 0"
          class="at-row sel-list-header"
        >
          <div
            v-if="multiple"
            class="sel-list-round at-col at-col-1"
            @click="() => checkeALL()"
          >
            <input
              type="checkbox"
              :checked="checkedALL"
            >
            <label
              for="checkbox"
              :class="checkedALL ? 'check_label' : ''"
            />
          </div>
          <div
            v-if="!multiple"
            class="sel-list-round at-col at-col-1"
          />
          <div
            v-for="col,ind in columns"
            class="at-col"
          >
            {{ col.title }}
          </div>
        </div>
        <div
          v-for="item,index in tableData"
          :key="index"
          class="at-row"
          @click="() => rowClick ? handleChange(item) : null"
        >
          <div
            v-if="multiple || (multiple == false)"
            class="sel-list-round at-col at-col-1"
            @click="() => handleChange(item)"
          >
            <input
              type="checkbox"
              class="check_input"
              :checked="checkedKeys.indexOf(item[idKey]) != -1"
            >
            <label
              for="checkbox"
              :class="checkedKeys.indexOf(item[idKey]) != -1 ? 'check_label' : ''"
            />
          </div>
          <div
            v-for="col,ind in columns"
            :key="ind"
            class="at-col"
          >
            {{ item[col.field] }}
          </div>
        </div>
      </div>
      <AtPagination
        v-show="pageAble"
        class="sel-list-page"
        icon
        :total="pagination.total"
        :page-size="pagination.pageSize"
        :current="pagination.current"
        :on-page-change="onPageChange"
      />
    </div>
  </div>
</template>

<script>
import "./index.scss";
import request from "@/utils/request";
import FilterDrawer from "./filterDrawer/index.vue";
import { AtInput, AtIcon, AtTabs, AtTabsPane, AtPagination, AtTag, AtDrawer,AtFloatLayout} from "taro-ui-vue";
export default {
    components: {
        AtInput,
        AtIcon,
        // AtTabs,
        // AtTabsPane,
        AtPagination,
        AtTag,
        AtDrawer,
        FilterDrawer,
        AtFloatLayout
    },
    props: {
        config: {
            type: Object,
            default: () => {},
        },
        data: {
            type: Array,
            default: () => [],
        },
    },
    data() {
        return {
            tableData: [], // 数据
            idKey: "", // 数据的唯一标识，用来判断是否选中
            checkedALL: false, // 是否全选
            checkedList:  [], // 选中数据
            checkedKeys: [], // 选中数据key
            columns: [], // 列配置
            multiple: null, // 列表选择类型
            rowClick: false, // 行点击选中
            showChecked: false, // 是否在头部展示选中的数据
            drawerShow: false, // 是否显示抽屉
            drawerFilter: false, // 筛选的抽屉
            pageAble: true, // 是否展示分页器
            current: 0, // tab页
            search: "",
            params: { // 接口的请求配置
                page: 1,
                size: 15,
                orgCode: "",
                orgName: "",
                userCode: "",
                userName: ""
            },
            pagination: { // 分页器的配置
                total: null,
                current: 1,
                pageSize: 15
            }
        };
    },
    watch: {
        config: {
            deep: true,
            handler(val, _) {
                if( typeof val == "object" ) {
                    const { columns, multiple, idKey, rowClick, showChecked, pageAble, ...others } = val;
                    this.columns = columns || [];
                    this.multiple = multiple;
                    this.rowClick = rowClick || false;
                    this.showChecked = showChecked || false;
                    this.pageAble = typeof pageAble == false ? false : true;
                    if(typeof idKey != "undefined" && idKey != this.idKey) {
                        this.idKey = idKey;
                        // console.log(this.formatData());
                        // this.value = this.formatData();
                    }
                    console.log(">>>config", val, others);
                }
            },
            immediate: true
        },
        data: {
            deep: true,
            handler(val, _) {
                if(val && val.length > 0){
                    this.checkedList = val;
                    this.checkedKeys = val.map(v => v[this.idKey]);
                    this.$emit('onCheckChange', {
                        checkedList: this.checkedList,
                        checkedKeys: this.checkedKeys
                    })
                }
                console.log(">>>data", val);
            },
            immediate: true
        }
    },
    created() {
        this.getList()
    },
    methods: {
        /**
         * @description: 获取选人列表
         */
        getList() {
            this.$emit("loading", true);
            request.get("/crm-mdm/v1/adminWeb/userReport/findByConditions", this.params)
            .then(res => {
                let {records, pages, current, size, total} = res || {};
                this.pagination = {
                    current: current,
                    pageSize: size,
                    total: total
                };
                this.tableData = records;
                this.$emit("loading", false);
            }).catch(_ => this.$emit("loading", false))
        },
        /**
         * @description: 搜索框失去焦点开始搜索事件
         * @param {*} keywords 搜索框的值
         */
        handleInput () {
            let keywords = this.search;
            this.current == 0 ? this.params.userCode = keywords : this.params.orgCode = keywords;
            this.getList();
        },
        /**
         * @description: 搜索款改变事件
         * @param {*} e 输入框改变的值
         */        
        searchChange(e) {
            this.search = e;
        },
        /**
         * @description: tab切换事件
         * @param {*} index tab切换栏的index
         */
        tabsClick (index) {
            this.params.userCode = "";
            this.params.orgCode = "";
            this.search = "";
            this.current = index;
            this.getList();
        },
        /**
         * @description: 抽屉点击确认事件
         * @param {*} params 搜索参数
         */        
        filterSubmit (params) {
            const { userCode, orgCode, userName, orgName } = params || {};
            this.params.userCode = userCode || "";
            this.params.orgCode = orgCode || "";
            this.params.userName = userName || "";
            this.params.orgName = orgName || "";
            this.search = "";
            this.drawerFilter = false;
            this.getList();
        },
        /**
         * @description: 行选择事件
         * @param {*} row 当前行的数据
         */
        handleChange (row) {
            const index = this.checkedKeys.findIndex(v => v == row[this.idKey]);
            if(index == -1) {
                if(this.multiple == false) {
                    this.checkedList = [row];
                    this.checkedKeys = [row[this,this.idKey]];
                } else {
                    this.checkedList.push(row);
                    this.checkedKeys.push(row[this.idKey]);
                }
            } else {
                this.checkedList.splice(index, 1);
                this.checkedKeys.splice(index, 1);
            }
            this.$emit('onCheckChange', {
                checkedList: this.checkedList,
                checkedKeys: this.checkedKeys
            })
        },
        /**
         * @description: 全选/全不选
         */
        checkeALL () {
            this.checkedALL = !this.checkedALL;
            if(!this.checkedALL) {
                this.checkedList = [];
                this.checkedKeys = [];
            } else {
                this.checkedList = this.tableData;
                this.checkedKeys = this.tableData.map(v => v[this.idKey]);
            }
            this.$emit('onCheckChange', {
                checkedList: this.checkedList,
                checkedKeys: this.checkedKeys
            })
        },
        /**
         * @description: 清空选择的数据
         */
        clear () {
            this.checkedList = [];
            this.checkedKeys = [];
            this.search = "";
        },
        showDrawer (key) {
            this[key] = true;
        },
        /**
         * @description: 点击页码事件
         * @param {*} current 当前页码
         */
        onPageChange ({ current }) {
            this.params.page = current;
            this.getList();
        }
    }
};
</script>
