import React from 'react';
import Excel from 'exceljs';

const columns = [
    { header: 'Image', key: 'image' }, // For image only
    { header: 'First Name', key: 'firstName' },
    { header: 'Last Name', key: 'lastName' },
    { header: 'Purchase Price', key: 'purchasePrice' },
    { header: 'Payments Made', key: 'paymentsMade' }
];
const data = [
    {
        imageUrl: '/Kylie.jfif',
        firstName: 'Kylie',
        lastName: 'James',
        purchasePrice: 1000,
        paymentsMade: 900
    },
    {
        imageUrl: '/Harry.jfif',
        firstName: 'Harry',
        lastName: 'Peake',
        purchasePrice: 1000,
        paymentsMade: 1000
    }
];

const workSheetName = 'Worksheet-1';
const workBookName = 'MyWorkBook';
const myInputId = 'myInput';

export default function App() {
    const workbook = new Excel.Workbook();
    const saveExcel = async () => {
        try {
            const myInput = document.getElementById(myInputId);
            const fileName = myInput.value || workBookName;

            const worksheet = workbook.addWorksheet(workSheetName);

            // Set up headers
            worksheet.columns = columns.map((col, index) => ({
                header: col.header,
                key: col.key,
                width: index === 0 ? 15 : 20, // Image column a bit smaller
                alignment: { vertical: 'middle', horizontal: 'center' }
            }));

            worksheet.getRow(1).font = { bold: true };

            for (let i = 0; i < data.length; i++) {
                const person = data[i];
                const rowIndex = i + 2;

                // Add row data (image left blank intentionally)
                worksheet.addRow({
                    image: '',
                    firstName: person.firstName,
                    lastName: person.lastName,
                    purchasePrice: person.purchasePrice,
                    paymentsMade: person.paymentsMade
                });

                // Adjust row height to fit oval image
                worksheet.getRow(rowIndex).height = 70;

                // Fetch and embed image
                const response = await fetch(window.location.origin + person.imageUrl);
                const imageBuffer = await response.arrayBuffer();

                const imageId = workbook.addImage({
                    buffer: imageBuffer,
                    extension: 'jpeg' // use 'png' if image has transparency
                });

                // Add image with oval shape appearance
                worksheet.addImage(imageId, {
                    tl: { col: 0, row: rowIndex - 1 }, // top-left of the image cell
                    ext: { width: 100, height: 90 },   // 👈 oval effect
                    editAs: 'oneCell'
                });
            }

            // Border for all cells
            worksheet.eachRow({ includeEmpty: false }, row => {
                row.eachCell(cell => {
                    cell.border = {
                        top: { style: 'thin' },
                        left: { style: 'thin' },
                        bottom: { style: 'thin' },
                        right: { style: 'thin' }
                    };
                });
            });

            const buf = await workbook.xlsx.writeBuffer();
            const blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });

            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `${fileName}.xlsx`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            console.error('<<<ERROR>>>', error);
        } finally {
            workbook.removeWorksheet(workSheetName);
        }
    };



    return (
        <>
            <style>
                {`
          table, th, td {
            border: 1px solid black;
            border-collapse: collapse;
            textAlign: center;
          }
           th, td { 
             padding: 4px;
           }
        `}
            </style>
            <div style={{ textAlign: 'center' }}>
                <div>
                    Export to excel from table
                    <br />
                    <br />
                    Export to : <input id={myInputId} defaultValue={workBookName} /> .xlsx
                </div>

                <br />
                <div>
                    <button onClick={saveExcel}>Export</button>
                </div>

                <br />

                <div>
                    <table style={{ margin: '0 auto' }}>
                        <thead>
                            <tr>
                                {columns.map(({ header }, index) => (
                                    <th key={index}>{header}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((row, rowIndex) => (
                                <tr key={rowIndex}>
                                    {/* Column 1: Image Only */}
                                    <td style={{ textAlign: 'center' }}>
                                        <img
                                            src={row.imageUrl}
                                            width={40}
                                            height={40}
                                            style={{ borderRadius: '50%' }}
                                        />
                                    </td>

                                    {/* Column 2: First Name */}
                                    <td>{row.firstName}</td>

                                    {/* Other columns */}
                                    <td>{row.lastName}</td>
                                    <td>{row.purchasePrice}</td>
                                    <td>{row.paymentsMade}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                </div>
            </div>
        </>
    );
} 