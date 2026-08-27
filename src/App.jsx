import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MyModalComponent from './DragAndDrop.jsx'
import Material from './MaterialUI.jsx'
import Socialicons from './SocialIcons.jsx'
import TimePickerOnly from './TimePicker.jsx'
import DateRangePicker from './DateRangePicker.jsx'
import ExcelExport from './ExcelExport.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
          </p>
          <MyModalComponent />
          <Material />
          <Socialicons />          
          <TimePickerOnly />
          <div className="row">
              <div className="col-6">
                  <DateRangePicker

                  />
              </div>
          </div>

         

          <ExcelExport />
    </>
  )
}

export default App
//import React, { useRef, useState } from 'react';
//import DateRangePicker from 'react-bootstrap-daterangepicker';
//import 'bootstrap-daterangepicker/daterangepicker.css';

//function App() {
//    const keyRef = useRef();
//    const [dates, setDates] = useState({
//        startDate: window.moment('2020/03/01'),
//        endDate: window.moment('2020/03/15')
//    });
//    const [ranges, setRanges] = useState({
//        'First Range': [window.moment().subtract(2, 'days'), window.moment().add(2, 'days')]
//    });

//    const handleApply = (event, picker) => {
//        setDates({
//            startDate: picker.startDate,
//            endDate: picker.endDate
//        });
//    };

//    const handleCancel = (event, picker) => {
//        picker.element.val(''); // Clear the input field
//    };

//    const handleChangeRanges = () => {
//        const picker = keyRef.current?.$picker.data('daterangepicker');
//        if (picker) {
//            picker.element.val(''); // Clear selected value
//            picker.setStartDate(window.moment().subtract(1, 'week'));
//            picker.setEndDate(window.moment());
//        }
//    };

//    return (
//        <div className="container mt-5">
//            <h2>React Bootstrap DateRangePicker Demo</h2>

//            <DateRangePicker
//                ref={keyRef}
//                onApply={handleApply}
//                onCancel={handleCancel}
//                initialSettings={{
//                    ranges: ranges,
//                    startDate: dates.startDate,
//                    endDate: dates.endDate
//                }}
//            >
//                <input type="text" className="form-control col-4" placeholder="Select date range" />
//            </DateRangePicker>

//            <br />

//            <h5>Start Date: <small>{dates.startDate.format('YYYY-MM-DD')}</small></h5>
//            <h5>End Date: <small>{dates.endDate.format('YYYY-MM-DD')}</small></h5>
//            <h5>Ranges: <small>{JSON.stringify(ranges)}</small></h5>

//            <button
//                type="button"
//                className="btn btn-primary mt-3"
//                onClick={handleChangeRanges}
//            >
//                Change Date Range to Last Week
//            </button>
//        </div>
//    );
//}

//export default App;
