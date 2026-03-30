<template>
  <div ref="BL" :class="dropdownStates.datePicker ? 'z-50' : ''" class="dropdown relative z-40 mb-0">
    <!-- Trigger Button -->
    <span tabindex="0" role="button" ref="closeBL" id="article-type-dropdowm"
      class="w-full cursor-pointer inline-flex items-center gap-x-2 text-xs font-medium rounded-lg text-theme-primary">
      <div
        class="flex justify-start  w-full p-1 bg-theme-tertiary border border-theme-lux rounded-lg cursor-pointer items-center gap-2 transition">
        <span v-if="dates" :id="dates.elementId"
          class="w-full mx-0 px-2 py-1  bg-theme-tertiary flex rounded-md hover:bg-theme-secondary/10 font-medium text-[12px] text-theme-primary">
          {{ render.startDate }} &rarr; {{ render.endDate }}
        </span>
      </div>
    </span>

    <!-- Dropdown Content -->
    <div v-if="dropdownStates.datePicker"
      class="absolute z-50 w-full mt-2 top-[30px] border border-theme-lux py-2 pb-6 shadow-lg rounded-md bg-theme-secondary ">

      <div class="px-2 min-h-[40px] pt-2 space-y-0 flex flex-col">
        <!-- Date Inputs -->
        <div class="bg-theme-tertiary rounded-lg">
          <div class="flex flex-col justify-start space-y-1.5">
            <div
              class="flex py-1 px-1 bg-theme-secondary/10 border border-theme-layout rounded-md justify-start cols-2 divide-x  divide-x-theme-layout ">
              <input type="text" v-model="render.startDate"
                class="text-[12px] font-medium h-[20px] px-2 bg-transparent focus:ring-0 focus:outline-none block w-full text-theme-primary"
                placeholder="Start Date">
              <input type="text" v-model="render.endDate"
                class="text-[12px] font-medium h-[20px] px-2 bg-transparent focus:ring-0 focus:outline-none block w-full text-theme-primary"
                placeholder="End Date">
            </div>
          </div>
        </div>

        <!-- Calendar -->
        <div class=" w-full  date-range-picker p-4  rounded-lg">
          <!-- Month Navigation -->
          <div class="flex justify-between mb-4">
            <div class="w-full flex items-center justify-between">
              <div class="text-sm font-medium text-theme-primary">
                <span>{{ monthNames[currentMonth] }} {{ currentYear }}</span>
              </div>
              <span class="flex justify-between gap-x-2">
                <button @click="prevMonth"
                  class="p-1 hover:bg-theme-secondary/10 rounded-md text-theme-secondary transition-colors">
                  <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                      stroke-linejoin="round" />
                  </svg>
                </button>
                <button @click="nextMonth"
                  class="p-1 hover:bg-theme-secondary/10 rounded-md text-theme-secondary transition-colors">
                  <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                      stroke-linejoin="round" />
                  </svg>
                </button>
              </span>
            </div>
          </div>

          <!-- Calendar Grid -->
          <div class="grid grid-cols-7 text-center">
            <div v-for="day in daysOfWeek" :key="day" class="mb-2 text-[11px] font-normal text-theme-secondary">
              {{ day }}
            </div>
            <div v-for="date in calendar" :key="date.date" :class="[
              'p-2 text-[12.4px] cursor-pointer transition duration-300 ease-in-out',
              {
                'bg-blue-400 text-white font-medium rounded': isStartOrEndDate(date.date),
                'bg-theme-secondary/10 text-theme-primary': isDateInRange(date.date),
                'text-theme-primary hover:bg-theme-secondary/10 hover:rounded-md': date.date && !isStartOrEndDate(date.date) && !isDateInRange(date.date)
              }
            ]" @click="selectDate(date.date)">
              {{ date.day }}
            </div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex justify-end mx-4 mt-3 gap-x-2">
        <button @click="closePicker()"
          class="py-1.5 px-3 text-xs font-medium rounded-lg text-theme-secondary hover:bg-theme-secondary/10 transition-colors">
          Cancel
        </button>
        <button @click="setDateRange()"
          class="py-1.5 px-3 text-xs font-medium rounded-lg text-action-button bg-action-button  transition-colors">
          Done
        </button>
      </div>
    </div>
  </div>
</template>

<script>

import contentUtils from "@/utils/utils.js";

export default {
  name: 'DateRangePicker',
  props: {
    dates: Object,
    options: Object,
  },
  data() {
    return {

      dropdownStates: {
        datePicker: false,
        timePicker: false,
      },

      calendar: [],

      render: {
        startDate: null,
        endDate: null,
        startTime: '',
        endTime: '',

      },

      startDate: null,
      endDate: null,
      startTime: '',
      endTime: '',


      currentMonth: new Date().getMonth(),
      currentYear: new Date().getFullYear(),
      monthNames: [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
      ],
      daysOfWeek: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    };
  },
  created() {
    this.generateCalendar();
  },

  mounted() {

    //console.log( this.dates )
    this.GlobalDropdownHandler(
      this.$refs.BL,
      this.$refs.closeBL,
      this.dropdownStates,
      "datePicker",
      {
        outside: false,
        trigger: true,
      }
    );



    console.log(this.dates, this.render)

    if (typeof this.dates !== 'undefined') {
      if (this.dates.startDate !== '' && this.dates.startDate !== 'startDate') {


        this.render.startDate = contentUtils.getDate(this.dates.startDate);
        this.render.endDate = contentUtils.getDate(this.dates.endDate);

        let startD = this.convertFromISO(this.dates.startDate)
        let endD = this.convertFromISO(this.dates.endDate)
        let StartDobject = this.isoToHighlightFormat(startD)
        let EndDobject = this.isoToHighlightFormat(endD)

        this.startDate = new Date(StartDobject.year, StartDobject.month, StartDobject.day)   //new Date(2024, 6, 1) // Initial start date (July 1, 2024)
        this.endDate = new Date(EndDobject.year, EndDobject.month, EndDobject.day)  //new Date(2024, 6, 10) 



      }

    }




  },
  methods: {

    isoToHighlightFormat(isoString) {
      // Create a new Date object from the ISO string
      const date = new Date(isoString);

      // Extract the components needed for the new Date constructor
      const year = date.getUTCFullYear();
      const month = date.getUTCMonth();
      const day = date.getUTCDate();

      // Construct the new Date format string
      return { year: year, month: month, day: day };
    },

    convertFromISO(isoString) {
      // Create a new Date object from the ISO string
      const date = new Date(isoString);

      // Extract the components for the desired format
      const dayName = date.toLocaleString('en-US', { weekday: 'short' });
      const monthName = date.toLocaleString('en-US', { month: 'short' });
      const day = date.getDate();
      const year = date.getFullYear();
      const time = date.toLocaleTimeString('en-US', { hour12: false });
      const timeZoneOffset = date.getTimezoneOffset() / 60; // in hours
      const timeZone = timeZoneOffset > 0 ? `GMT-${timeZoneOffset.toString().padStart(2, '0')}00` : `GMT+${Math.abs(timeZoneOffset).toString().padStart(2, '0')}00`;

      // Include the full timezone name (assumed "China Standard Time" for GMT+0800)
      const fullTimeZoneName = "(China Standard Time)";

      // Construct the desired string format
      const formattedDate = `${dayName} ${monthName} ${day} ${year} ${time} ${timeZone} ${fullTimeZoneName}`;

      return formattedDate;
    },
    async updateDates() {

      const formData = new FormData();

      if (this.options.type == 'project') {
        formData.append('projectId', this.dates.id);
        formData.append('startDate', this.startDate);
        formData.append('endDate', this.endDate);
        formData.append('startTime', contentUtils.getTime(this.startDate));
        formData.append('dueTime', contentUtils.getTime(this.endDate));
        //  "/projects/update/dates"
        let ps = await this.ApiService.Put(this.options.path + 'dates', formData);
        if (ps.resultCode == 1) {
          // this.projects = ps.resultContent

        }

      }

      if (this.options.type == 'task') {
        formData.append('taskId', this.dates.id);
        formData.append('startDate', this.startDate);
        formData.append('endDate', this.endDate);
        formData.append('startTime', contentUtils.getTime(this.startDate));
        formData.append('dueTime', contentUtils.getTime(this.endDate));
        //  "/projects/update/dates"
        let ps = await this.ApiService.Put(this.options.path + 'dates', formData);
        if (ps.resultCode == 1) {
          // this.projects = ps.resultContent

        }

      }

    },
    setDateRange() {

      this.render.startTime = contentUtils.getTime(this.startDate)
      this.render.endTime = contentUtils.getTime(this.endDate)
      this.render.startDate = contentUtils.getDate(this.startDate)
      this.render.endDate = contentUtils.getDate(this.endDate)

      this.emitter.emit('date-updated', {
        startDate: this.startDate,
        endDate: this.endDate,
        startTime: this.startTime,
        endTime: this.endTime,
        render: this.render,
      })



      // :::::: update database
      //this.updateDates()

      this.closePicker()

    },

    trackInput() {

      this.startTime = contentUtils.getTime(this.startDate)
      this.endTime = contentUtils.getTime(this.endDate)


    },
    generateCalendar() {
      const startOfMonth = new Date(this.currentYear, this.currentMonth, 1);
      const endOfMonth = new Date(this.currentYear, this.currentMonth + 1, 0);
      const startDay = startOfMonth.getDay();
      const totalDays = endOfMonth.getDate();
      const calendar = [];

      // Fill calendar with null for the days before the first day of the month
      for (let i = 0; i < startDay; i++) {
        calendar.push({ date: null, day: '' });
      }

      for (let day = 1; day <= totalDays; day++) {
        calendar.push({ date: new Date(this.currentYear, this.currentMonth, day), day });
      }

      this.calendar = calendar;
    },
    selectDate(date) {

      console.log(date);

      if (!date) return;
      if (!this.startDate || (this.startDate && this.endDate)) {
        this.startDate = date;
        this.endDate = null;
      } else if (this.startDate && !this.endDate) {
        if (date < this.startDate) {
          this.endDate = this.startDate;
          this.startDate = date;
        } else {
          this.endDate = date;
        }
      }


      // ::::::::: set dates

      this.render.startDate = contentUtils.getDate(this.startDate)
      this.render.endDate = contentUtils.getDate(this.endDate)

    },
    isDateInRange(date) {
      if (!this.startDate || !this.endDate || !date) return false;
      return date > this.startDate && date < this.endDate;
    },
    isStartOrEndDate(date) {


      if (!date) return false;
      return (
        (this.startDate && date.getTime() === this.startDate.getTime()) ||
        (this.endDate && date.getTime() === this.endDate.getTime())
      );
    },
    prevMonth() {
      if (this.currentMonth === 0) {
        this.currentMonth = 11;
        this.currentYear--;
      } else {
        this.currentMonth--;
      }
      this.generateCalendar();
    },
    nextMonth() {
      if (this.currentMonth === 11) {
        this.currentMonth = 0;
        this.currentYear++;
      } else {
        this.currentMonth++;
      }
      this.generateCalendar();
    },

    closePicker() {


      this.dropdownStates.datePicker = false

      //document.getElementById(this.dates.elementId).click();


    },
  },
};
</script>

<style scoped>
.date-range-picker {
  max-width: 350px;
  margin: 0 auto;
}

.week {
  display: contents;
}

.day {
  width: 40px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
}
</style>