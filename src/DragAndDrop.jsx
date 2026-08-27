import React, { useState } from 'react';
import Modal from 'react-modal';
import Select from 'react-select';

// Sample options for the dropdowns
const options = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
];

const MyModalComponent = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption1, setSelectedOption1] = useState(null);
    const [selectedOption2, setSelectedOption2] = useState(null);
    const [selectedOption3, setSelectedOption3] = useState(null);    

    // Function to open the modal
    const openModal = () => {
        setIsOpen(true);
    };

    // Function to close the modal
    const closeModal = () => {
        setIsOpen(false);
    };   
    

    return (
        <div> {/* Apply theme class to the root */}
            {/* Button to trigger modal */}
            <button onClick={openModal}>Open Modal</button>            

            {/* Modal component */}
            <Modal
                isOpen={isOpen}
                onRequestClose={closeModal}
                contentLabel="Example Modal"
                className="modal-content"
                overlayClassName="modal-overlay"
                shouldCloseOnOverlayClick={false} 
            >
                <h2>Select Options</h2>

                
                <div>
                    <label>Dropdown 1:</label>
                    <Select
                        value={selectedOption1}
                        onChange={setSelectedOption1}
                        options={options}
                    />
                </div>

                
                <div>
                    <label>Dropdown 2:</label>
                    <Select
                        value={selectedOption2}
                        onChange={setSelectedOption2}
                        options={options}
                    />
                </div>

                
                <div>
                    <label>Dropdown 3:</label>
                    <Select
                        value={selectedOption3}
                        onChange={setSelectedOption3}
                        options={options}
                    />
                </div>

                
                <button onClick={closeModal}>Close Modal</button>
            </Modal>
        </div>
    );
};

export default MyModalComponent;
