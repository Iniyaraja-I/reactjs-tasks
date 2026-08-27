import React, { useState } from "react";
import Datetime from "react-datetime";
import "react-datetime/css/react-datetime.css";
import moment from "moment";

const TimePickerOnly = () => {
    const [selectedTime, setSelectedTime] = useState(null);

    const timeFormat = "hh:mm:ss A";

    // Only allow time picking
    const isValidDate = () => false;

    return (
        <div className="p-4">
            <h2 className="text-xl mb-2">Select Time</h2>
            <Datetime
                dateFormat={false}
                timeFormat={timeFormat}
                value={selectedTime}
                onChange={(val) => setSelectedTime(val)}
                isValidDate={isValidDate}
            />
            {selectedTime && (
                <p className="mt-2">Selected Time: {moment(selectedTime).format(timeFormat)}</p>
            )}
        </div>
    );
};

export default TimePickerOnly;
