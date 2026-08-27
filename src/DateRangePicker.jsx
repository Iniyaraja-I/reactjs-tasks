import React, { useRef, useState } from 'react';
import 'bootstrap-daterangepicker/daterangepicker.css';
import DateRangePicker from 'react-bootstrap-daterangepicker';

function CustomDateRangePicker() {
    const keyRef = useRef();
    const [dates, setDates] = useState({
        startDate: window.moment('2020/03/01 12:00:00 PM'),
        endDate: window.moment('2020/03/15 12:00:00 PM')
    });

    const handleApply = (event, picker) => {
        setDates({
            startDate: picker.startDate,
            endDate: picker.endDate
        });
    };

    const ranges = {
        'Today': [window.moment(), window.moment()],
        'Yesterday': [window.moment().subtract(1, 'days'), window.moment().subtract(1, 'days')],
        'Last 7 Days': [window.moment().subtract(6, 'days'), window.moment()],
        'Last 15 Days': [window.moment().subtract(14, 'days'), window.moment()],
        'Last 30 Days': [window.moment().subtract(29, 'days'), window.moment()],
        '2024': [window.moment('2024-01-01 00:00:00'), window.moment('2024-12-31 23:59:59')],
        '2025': [window.moment('2025-01-01 00:00:00'), window.moment('2025-12-31 23:59:59')]
    };

    return (
        <div>
            <DateRangePicker
                ref={keyRef}
                onApply={handleApply}
                initialSettings={{
                    startDate: window.moment().subtract(1, 'days'),
                    endDate: window.moment().add(1, 'days'),
                    ranges: ranges,
                    timePicker: true,
                    timePicker24Hour: false, // set true for 24-hour format
                    timePickerSeconds: true,
                    alwaysShowCalendars: true,
                    showDropdowns: true,
                    showCustomRangeLabel: true,
                    autoApply: false,
                    locale: {
                        format: 'MM/DD/YYYY hh:mm:ss A'
                    }
                }}
            >
                <input type="text" className="form-control col-4" />
            </DateRangePicker>

            <br />
            <h4>startDate: {dates.startDate.format('MM/DD/YYYY hh:mm:ss A')}</h4>
            <h4>endDate: {dates.endDate.format('MM/DD/YYYY hh:mm:ss A')}</h4>
        </div>
    );
}

export default CustomDateRangePicker;
