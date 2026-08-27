import React from 'react';
import { FaHome, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'; // Importing icons from FontAwesome

const Socialicons = () => {
    return (
        <div style={styles.container}>
            <h2>Social Media Icons</h2>
            <div style={styles.iconContainer}>
                {/* Home Icon */}
                <div style={styles.iconBox}>
                    <FaHome style={styles.icon} />
                    <p>Home</p>
                </div>

                {/* Facebook Icon */}
                <div style={styles.iconBox}>
                    <FaFacebook style={styles.icon} />
                    <p>Facebook</p>
                </div>

                {/* Instagram Icon */}
                <div style={styles.iconBox}>
                    <FaInstagram style={styles.icon} />
                    <p>Instagram</p>
                </div>

                {/* Twitter Icon */}
                <div style={styles.iconBox}>
                    <FaTwitter style={styles.icon} />
                    <p>Twitter</p>
                </div>
            </div>
        </div>
    );
};

// Simple styles to center the icons
const styles = {
    container: {
        textAlign: 'center',
        marginTop: '30px',
    },
    iconContainer: {
        display: 'flex',
        justifyContent: 'space-around',
        flexWrap: 'wrap',
        marginTop: '20px',
    },
    iconBox: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        margin: '10px',
        cursor: 'pointer',
    },
    icon: {
        fontSize: '50px',
        marginBottom: '10px',
        color: '#333',
    }
};

export default Socialicons;

