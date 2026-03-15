<template>
    <div class="data-picker">
      <div class="container">
        <div class="data-picker-page-body">
          <div>
            <div v-for="(item, index) in years" :key="index" style="line-height: 50px; text-align: center;">{{item}}年</div>
          </div>
          <div>
            <div v-for="(item, index) in months" :key="index" style="line-height: 50px; text-align: center;">{{item}}月</div>
          </div>
          <div>
            <div v-for="(item, index) in days" :key="index" style="line-height: 50px; text-align: center;">{{item}}日</div>
          </div>
        </div>
      </div>
    </div>
</template>

<script>
export default {
  name: "index",
  props: {
    maxDate: "", // 最大选择时间
    minDate: "", // 最小选择时间
  },
  data() {

    return {
      years: [],
      months: [],
      days: [],
      value: [9999, 1, 1],
    }
  },
  created(){
    this.initData()
  },
  methods: {
    initData() {
      const date = new Date()
      const years = []
      const months = []
      const days = []

      for (let i = 1990; i <= date.getFullYear(); i++) {
        years.push(i)
      }

      for (let i = 1; i <= 12; i++) {
        months.push(i)
      }

      for (let i = 1; i <= 31; i++) {
        days.push(i)
      }
      this.years = years
      this.months = months
      this.days = days

    }
  }
}
</script>

<style scoped>

</style>
