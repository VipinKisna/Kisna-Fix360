export class DateFormatModel {

  static getFormDateFormat(selectedDates: Date): string | null {
    if (!selectedDates) {
      return;
    }
    // Format the start date as yyyy/mm/dd
    const startYear = selectedDates.getFullYear();
    const startMonth = (selectedDates.getMonth() + 1).toString().padStart(2, "0"); // Month is 0-indexed, so add 1
    const startDay = selectedDates.getDate().toString().padStart(2, "0");
    return `${startYear}-${startMonth}-${startDay}`;
  }

  static getToDateFormat(selectedDates: Date | string): string | null {
    if (!selectedDates) {
      return null; // Handle the case when selectedDates is not provided
    }

    // Check if selectedDates is a string and try to parse it into a Date object
    if (typeof selectedDates === 'string') {
      const dateParts = selectedDates.split('-');
      if (dateParts.length === 3) {
        const year = parseInt(dateParts[2], 10);
        const month = parseInt(dateParts[1], 10) - 1; // Month is 0-based
        const day = parseInt(dateParts[0], 10);

        // Validate the components
        if (!isNaN(year) && !isNaN(month) && !isNaN(day)) {
          selectedDates = new Date(year, month, day);
        }
      }
    }

    // Check if selectedDates is now a valid Date object
    if (selectedDates instanceof Date && !isNaN(selectedDates.getTime())) {
      let endDate = new Date(selectedDates);
      let endYear = endDate.getFullYear();
      let endMonth = (endDate.getMonth() + 1).toString().padStart(2, "0");
      let endDay = endDate.getDate().toString().padStart(2, "0");
      return `${endYear}-${endMonth}-${endDay}`;
    }

    return null; // Handle the case when selectedDates is not a valid Date or string
  }

  static insertHyphens(value: string): string {
    value = value.replace(/[^0-9]/g, '');
    let formattedValue = '';

    if (value.length >= 2) {
      formattedValue = value.slice(0, 2) + '-';
      if (value.length >= 4) {
        formattedValue += value.slice(2, 4) + '-';
        if (value.length > 4) {
          formattedValue += value.slice(4, 8);
        }
      } else {
        formattedValue += value.slice(2);
      }
    } else {
      formattedValue = value;
    }

    return formattedValue;
  };

  static getIntechDateFormat(dateInput: string): string | null {
    if (!dateInput) {
      return null;
    }

    let dateObj: Date;

    // Check if the date input is an ISO 8601 formatted string
    if (dateInput.includes('T')) {
      dateObj = new Date(dateInput);
    } else {
      // Split the input date by "-"
      const dateParts = dateInput.split('-');
      let day: number, month: number, year: number;

      // Check if the input is in DD-MM-YYYY format
      if (dateParts.length === 3 && dateParts[0].length === 2 && dateParts[1].length === 2 && dateParts[2].length === 4) {
        // Assume DD-MM-YYYY format
        day = parseInt(dateParts[0], 10);
        month = parseInt(dateParts[1], 10) - 1; // Month is 0-indexed in Date object
        year = parseInt(dateParts[2], 10);
      } else if (dateParts.length === 3 && dateParts[0].length === 4 && dateParts[1].length === 2 && dateParts[2].length === 2) {
        // Assume YYYY-MM-DD format
        year = parseInt(dateParts[0], 10);
        month = parseInt(dateParts[1], 10) - 1; // Month is 0-indexed in Date object
        day = parseInt(dateParts[2], 10);
      } else {
        // Invalid date format
        return null;
      }

      dateObj = new Date(year, month, day);
    }

    // Return the date in the desired format
    return dateObj.toISOString(); // You can change the format as needed
  }
}