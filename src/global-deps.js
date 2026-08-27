// src/global-deps.js
import $ from 'jquery';
import moment from 'moment';

// Attach them globally BEFORE daterangepicker loads
window.$ = $;
window.jQuery = $;
window.moment = moment;
