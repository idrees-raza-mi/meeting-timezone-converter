// Comprehensive list of world timezones
const commonTimezones = [
    // UTC/GMT
    { value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
    { value: 'GMT', label: 'GMT (Greenwich Mean Time)' },
    
    // Americas - North America
    { value: 'America/New_York', label: 'New York (Eastern Time)' },
    { value: 'America/Chicago', label: 'Chicago (Central Time)' },
    { value: 'America/Denver', label: 'Denver (Mountain Time)' },
    { value: 'America/Los_Angeles', label: 'Los Angeles (Pacific Time)' },
    { value: 'America/Anchorage', label: 'Anchorage (Alaska Time)' },
    { value: 'Pacific/Honolulu', label: 'Honolulu (Hawaii Time)' },
    { value: 'America/Phoenix', label: 'Phoenix (Mountain Standard Time)' },
    { value: 'America/Toronto', label: 'Toronto (Eastern Time)' },
    { value: 'America/Vancouver', label: 'Vancouver (Pacific Time)' },
    { value: 'America/Montreal', label: 'Montreal (Eastern Time)' },
    { value: 'America/Halifax', label: 'Halifax (Atlantic Time)' },
    { value: 'America/St_Johns', label: 'St. Johns (Newfoundland Time)' },
    { value: 'America/Winnipeg', label: 'Winnipeg (Central Time)' },
    { value: 'America/Edmonton', label: 'Edmonton (Mountain Time)' },
    { value: 'America/Mexico_City', label: 'Mexico City (Central Time)' },
    { value: 'America/Tijuana', label: 'Tijuana (Pacific Time)' },
    { value: 'America/Cancun', label: 'Cancun (Eastern Time)' },
    { value: 'America/Guatemala', label: 'Guatemala City (Central Time)' },
    { value: 'America/Belize', label: 'Belize City (Central Time)' },
    { value: 'America/Costa_Rica', label: 'San Jose, Costa Rica (Central Time)' },
    { value: 'America/Panama', label: 'Panama City (Eastern Time)' },
    { value: 'America/Havana', label: 'Havana, Cuba (Eastern Time)' },
    { value: 'America/Jamaica', label: 'Kingston, Jamaica (Eastern Time)' },
    { value: 'America/Nassau', label: 'Nassau, Bahamas (Eastern Time)' },
    { value: 'America/Barbados', label: 'Bridgetown, Barbados (Atlantic Time)' },
    
    // Americas - South America
    { value: 'America/Sao_Paulo', label: 'São Paulo, Brazil (Brasília Time)' },
    { value: 'America/Rio_Branco', label: 'Rio Branco, Brazil (Acre Time)' },
    { value: 'America/Manaus', label: 'Manaus, Brazil (Amazon Time)' },
    { value: 'America/Argentina/Buenos_Aires', label: 'Buenos Aires, Argentina' },
    { value: 'America/Santiago', label: 'Santiago, Chile' },
    { value: 'America/Lima', label: 'Lima, Peru (Eastern Time)' },
    { value: 'America/Bogota', label: 'Bogotá, Colombia (Eastern Time)' },
    { value: 'America/Caracas', label: 'Caracas, Venezuela' },
    { value: 'America/La_Paz', label: 'La Paz, Bolivia (Eastern Time)' },
    { value: 'America/Asuncion', label: 'Asunción, Paraguay' },
    { value: 'America/Montevideo', label: 'Montevideo, Uruguay' },
    { value: 'America/Guyana', label: 'Georgetown, Guyana (Atlantic Time)' },
    { value: 'America/Suriname', label: 'Paramaribo, Suriname' },
    { value: 'America/Cayenne', label: 'Cayenne, French Guiana' },
    
    // Europe
    { value: 'Europe/London', label: 'London (Greenwich Mean Time)' },
    { value: 'Europe/Dublin', label: 'Dublin (Greenwich Mean Time)' },
    { value: 'Europe/Paris', label: 'Paris (Central European Time)' },
    { value: 'Europe/Berlin', label: 'Berlin (Central European Time)' },
    { value: 'Europe/Rome', label: 'Rome (Central European Time)' },
    { value: 'Europe/Madrid', label: 'Madrid (Central European Time)' },
    { value: 'Europe/Amsterdam', label: 'Amsterdam (Central European Time)' },
    { value: 'Europe/Brussels', label: 'Brussels (Central European Time)' },
    { value: 'Europe/Vienna', label: 'Vienna (Central European Time)' },
    { value: 'Europe/Zurich', label: 'Zurich (Central European Time)' },
    { value: 'Europe/Stockholm', label: 'Stockholm (Central European Time)' },
    { value: 'Europe/Oslo', label: 'Oslo (Central European Time)' },
    { value: 'Europe/Copenhagen', label: 'Copenhagen (Central European Time)' },
    { value: 'Europe/Helsinki', label: 'Helsinki (Eastern European Time)' },
    { value: 'Europe/Warsaw', label: 'Warsaw (Central European Time)' },
    { value: 'Europe/Prague', label: 'Prague (Central European Time)' },
    { value: 'Europe/Budapest', label: 'Budapest (Central European Time)' },
    { value: 'Europe/Bucharest', label: 'Bucharest (Eastern European Time)' },
    { value: 'Europe/Athens', label: 'Athens (Eastern European Time)' },
    { value: 'Europe/Sofia', label: 'Sofia (Eastern European Time)' },
    { value: 'Europe/Belgrade', label: 'Belgrade (Central European Time)' },
    { value: 'Europe/Zagreb', label: 'Zagreb (Central European Time)' },
    { value: 'Europe/Ljubljana', label: 'Ljubljana (Central European Time)' },
    { value: 'Europe/Sarajevo', label: 'Sarajevo (Central European Time)' },
    { value: 'Europe/Skopje', label: 'Skopje (Central European Time)' },
    { value: 'Europe/Podgorica', label: 'Podgorica (Central European Time)' },
    { value: 'Europe/Tirana', label: 'Tirana (Central European Time)' },
    { value: 'Europe/Kiev', label: 'Kiev (Eastern European Time)' },
    { value: 'Europe/Minsk', label: 'Minsk (Eastern European Time)' },
    { value: 'Europe/Moscow', label: 'Moscow (Moscow Standard Time)' },
    { value: 'Europe/Istanbul', label: 'Istanbul (Turkey Time)' },
    { value: 'Europe/Lisbon', label: 'Lisbon (Western European Time)' },
    { value: 'Europe/Reykjavik', label: 'Reykjavik (Greenwich Mean Time)' },
    
    // Asia
    { value: 'Asia/Tokyo', label: 'Tokyo (Japan Standard Time)' },
    { value: 'Asia/Seoul', label: 'Seoul (Korea Standard Time)' },
    { value: 'Asia/Shanghai', label: 'Shanghai (China Standard Time)' },
    { value: 'Asia/Hong_Kong', label: 'Hong Kong (Hong Kong Time)' },
    { value: 'Asia/Taipei', label: 'Taipei (China Standard Time)' },
    { value: 'Asia/Singapore', label: 'Singapore (Singapore Time)' },
    { value: 'Asia/Kuala_Lumpur', label: 'Kuala Lumpur (Malaysia Time)' },
    { value: 'Asia/Bangkok', label: 'Bangkok (Indochina Time)' },
    { value: 'Asia/Ho_Chi_Minh', label: 'Ho Chi Minh City (Indochina Time)' },
    { value: 'Asia/Jakarta', label: 'Jakarta (Western Indonesia Time)' },
    { value: 'Asia/Manila', label: 'Manila (Philippine Time)' },
    { value: 'Asia/Kolkata', label: 'Mumbai/Delhi (India Standard Time)' },
    { value: 'Asia/Karachi', label: 'Karachi (Pakistan Standard Time)' },
    { value: 'Asia/Dhaka', label: 'Dhaka (Bangladesh Standard Time)' },
    { value: 'Asia/Colombo', label: 'Colombo (Sri Lanka Time)' },
    { value: 'Asia/Kathmandu', label: 'Kathmandu (Nepal Time)' },
    { value: 'Asia/Thimphu', label: 'Thimphu (Bhutan Time)' },
    { value: 'Asia/Yangon', label: 'Yangon (Myanmar Time)' },
    { value: 'Asia/Kabul', label: 'Kabul (Afghanistan Time)' },
    { value: 'Asia/Tashkent', label: 'Tashkent (Uzbekistan Time)' },
    { value: 'Asia/Almaty', label: 'Almaty (Kazakhstan Time)' },
    { value: 'Asia/Bishkek', label: 'Bishkek (Kyrgyzstan Time)' },
    { value: 'Asia/Dushanbe', label: 'Dushanbe (Tajikistan Time)' },
    { value: 'Asia/Ashgabat', label: 'Ashgabat (Turkmenistan Time)' },
    { value: 'Asia/Tehran', label: 'Tehran (Iran Standard Time)' },
    { value: 'Asia/Baghdad', label: 'Baghdad (Arabia Standard Time)' },
    { value: 'Asia/Kuwait', label: 'Kuwait City (Arabia Standard Time)' },
    { value: 'Asia/Riyadh', label: 'Riyadh (Arabia Standard Time)' },
    { value: 'Asia/Qatar', label: 'Doha (Arabia Standard Time)' },
    { value: 'Asia/Dubai', label: 'Dubai (Gulf Standard Time)' },
    { value: 'Asia/Muscat', label: 'Muscat (Gulf Standard Time)' },
    { value: 'Asia/Baku', label: 'Baku (Azerbaijan Time)' },
    { value: 'Asia/Yerevan', label: 'Yerevan (Armenia Time)' },
    { value: 'Asia/Tbilisi', label: 'Tbilisi (Georgia Time)' },
    { value: 'Asia/Jerusalem', label: 'Jerusalem (Israel Time)' },
    { value: 'Asia/Beirut', label: 'Beirut (Eastern European Time)' },
    { value: 'Asia/Damascus', label: 'Damascus (Eastern European Time)' },
    { value: 'Asia/Amman', label: 'Amman (Eastern European Time)' },
    { value: 'Asia/Nicosia', label: 'Nicosia (Eastern European Time)' },
    { value: 'Asia/Ulaanbaatar', label: 'Ulaanbaatar (Mongolia Time)' },
    { value: 'Asia/Pyongyang', label: 'Pyongyang (Korea Standard Time)' },
    
    // Africa
    { value: 'Africa/Cairo', label: 'Cairo (Eastern European Time)' },
    { value: 'Africa/Lagos', label: 'Lagos (West Africa Time)' },
    { value: 'Africa/Johannesburg', label: 'Johannesburg (South Africa Time)' },
    { value: 'Africa/Nairobi', label: 'Nairobi (East Africa Time)' },
    { value: 'Africa/Addis_Ababa', label: 'Addis Ababa (East Africa Time)' },
    { value: 'Africa/Dar_es_Salaam', label: 'Dar es Salaam (East Africa Time)' },
    { value: 'Africa/Kampala', label: 'Kampala (East Africa Time)' },
    { value: 'Africa/Kigali', label: 'Kigali (Central Africa Time)' },
    { value: 'Africa/Harare', label: 'Harare (Central Africa Time)' },
    { value: 'Africa/Lusaka', label: 'Lusaka (Central Africa Time)' },
    { value: 'Africa/Kinshasa', label: 'Kinshasa (West Africa Time)' },
    { value: 'Africa/Douala', label: 'Douala (West Africa Time)' },
    { value: 'Africa/Libreville', label: 'Libreville (West Africa Time)' },
    { value: 'Africa/Malabo', label: 'Malabo (West Africa Time)' },
    { value: 'Africa/Bangui', label: 'Bangui (West Africa Time)' },
    { value: 'Africa/Ndjamena', label: 'N\'Djamena (West Africa Time)' },
    { value: 'Africa/Niamey', label: 'Niamey (West Africa Time)' },
    { value: 'Africa/Bamako', label: 'Bamako (Greenwich Mean Time)' },
    { value: 'Africa/Abidjan', label: 'Abidjan (Greenwich Mean Time)' },
    { value: 'Africa/Accra', label: 'Accra (Greenwich Mean Time)' },
    { value: 'Africa/Dakar', label: 'Dakar (Greenwich Mean Time)' },
    { value: 'Africa/Conakry', label: 'Conakry (Greenwich Mean Time)' },
    { value: 'Africa/Freetown', label: 'Freetown (Greenwich Mean Time)' },
    { value: 'Africa/Monrovia', label: 'Monrovia (Greenwich Mean Time)' },
    { value: 'Africa/Bissau', label: 'Bissau (Greenwich Mean Time)' },
    { value: 'Africa/Nouakchott', label: 'Nouakchott (Greenwich Mean Time)' },
    { value: 'Africa/Casablanca', label: 'Casablanca (Western European Time)' },
    { value: 'Africa/Algiers', label: 'Algiers (Central European Time)' },
    { value: 'Africa/Tunis', label: 'Tunis (Central European Time)' },
    { value: 'Africa/Tripoli', label: 'Tripoli (Eastern European Time)' },
    { value: 'Africa/Khartoum', label: 'Khartoum (Central Africa Time)' },
    { value: 'Africa/Djibouti', label: 'Djibouti (East Africa Time)' },
    { value: 'Africa/Mogadishu', label: 'Mogadishu (East Africa Time)' },
    { value: 'Africa/Asmara', label: 'Asmara (East Africa Time)' },
    { value: 'Africa/Maputo', label: 'Maputo (Central Africa Time)' },
    { value: 'Africa/Windhoek', label: 'Windhoek (Central Africa Time)' },
    { value: 'Africa/Gaborone', label: 'Gaborone (Central Africa Time)' },
    { value: 'Africa/Maseru', label: 'Maseru (South Africa Time)' },
    { value: 'Africa/Mbabane', label: 'Mbabane (South Africa Time)' },
    
    // Australia and Oceania
    { value: 'Australia/Sydney', label: 'Sydney (Australian Eastern Time)' },
    { value: 'Australia/Melbourne', label: 'Melbourne (Australian Eastern Time)' },
    { value: 'Australia/Brisbane', label: 'Brisbane (Australian Eastern Time)' },
    { value: 'Australia/Adelaide', label: 'Adelaide (Australian Central Time)' },
    { value: 'Australia/Perth', label: 'Perth (Australian Western Time)' },
    { value: 'Australia/Darwin', label: 'Darwin (Australian Central Time)' },
    { value: 'Australia/Hobart', label: 'Hobart (Australian Eastern Time)' },
    { value: 'Pacific/Auckland', label: 'Auckland (New Zealand Time)' },
    { value: 'Pacific/Wellington', label: 'Wellington (New Zealand Time)' },
    { value: 'Pacific/Fiji', label: 'Suva, Fiji (Fiji Time)' },
    { value: 'Pacific/Tongatapu', label: 'Nuku\'alofa, Tonga (Tonga Time)' },
    { value: 'Pacific/Apia', label: 'Apia, Samoa (West Samoa Time)' },
    { value: 'Pacific/Port_Moresby', label: 'Port Moresby (Papua New Guinea Time)' },
    { value: 'Pacific/Noumea', label: 'Nouméa (New Caledonia Time)' },
    { value: 'Pacific/Tahiti', label: 'Papeete, Tahiti (Tahiti Time)' },
    { value: 'Pacific/Marquesas', label: 'Marquesas Islands Time' },
    { value: 'Pacific/Gambier', label: 'Gambier Islands Time' },
    { value: 'Pacific/Easter', label: 'Easter Island (Easter Island Time)' },
    { value: 'Pacific/Galapagos', label: 'Galápagos Islands Time' },
    { value: 'Pacific/Guam', label: 'Guam (Chamorro Time)' },
    { value: 'Pacific/Saipan', label: 'Saipan (Chamorro Time)' },
    { value: 'Pacific/Palau', label: 'Koror, Palau (Palau Time)' },
    { value: 'Pacific/Truk', label: 'Chuuk (Chuuk Time)' },
    { value: 'Pacific/Ponape', label: 'Pohnpei (Ponape Time)' },
    { value: 'Pacific/Kosrae', label: 'Kosrae (Kosrae Time)' },
    { value: 'Pacific/Majuro', label: 'Majuro (Marshall Islands Time)' },
    { value: 'Pacific/Kwajalein', label: 'Kwajalein (Marshall Islands Time)' },
    { value: 'Pacific/Tarawa', label: 'Tarawa (Gilbert Island Time)' },
    { value: 'Pacific/Enderbury', label: 'Enderbury (Phoenix Island Time)' },
    { value: 'Pacific/Kiritimati', label: 'Kiritimati (Line Islands Time)' },
    { value: 'Pacific/Chatham', label: 'Chatham Islands (Chatham Time)' },
    
    // Atlantic
    { value: 'Atlantic/Reykjavik', label: 'Reykjavik (Greenwich Mean Time)' },
    { value: 'Atlantic/Azores', label: 'Azores (Azores Time)' },
    { value: 'Atlantic/Madeira', label: 'Madeira (Western European Time)' },
    { value: 'Atlantic/Canary', label: 'Canary Islands (Western European Time)' },
    { value: 'Atlantic/Cape_Verde', label: 'Cape Verde (Cape Verde Time)' },
    { value: 'Atlantic/Bermuda', label: 'Bermuda (Atlantic Time)' },
    { value: 'Atlantic/Stanley', label: 'Stanley, Falkland Islands (Falkland Time)' },
    { value: 'Atlantic/South_Georgia', label: 'South Georgia (South Georgia Time)' }
];

let selectedTimezones = [];

// DOM elements
const meetingDateInput = document.getElementById('meeting-date');
const meetingTimeInput = document.getElementById('meeting-time');
const baseTimezoneSelect = document.getElementById('base-timezone');
const targetTimezonesSelect = document.getElementById('target-timezones');
const selectedTimezonesDiv = document.getElementById('selected-timezones');
const convertBtn = document.getElementById('convert-btn');
const resultsSection = document.getElementById('results-section');
const meetingTimesDiv = document.getElementById('meeting-times');
const shareBtn = document.getElementById('share-btn');
const shareMessage = document.getElementById('share-message');
const themeToggle = document.getElementById('theme-toggle');

// Initialize the app
function init() {
    populateTimezoneSelects();
    setDefaultDate();
    detectUserTimezone();
    setupEventListeners();
    loadTheme();
    loadFromURL();
}

// Populate timezone select dropdowns
function populateTimezoneSelects() {
    commonTimezones.forEach(tz => {
        // Base timezone select
        const baseOption = new Option(tz.label, tz.value);
        baseTimezoneSelect.appendChild(baseOption);
        
        // Target timezones select
        const targetOption = new Option(tz.label, tz.value);
        targetTimezonesSelect.appendChild(targetOption);
    });
}

// Set default date to today
function setDefaultDate() {
    const today = new Date();
    const dateString = today.toISOString().split('T')[0];
    meetingDateInput.value = dateString;
}

// Try to detect user's timezone
function detectUserTimezone() {
    try {
        const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const matchingTimezone = commonTimezones.find(tz => tz.value === userTimezone);
        
        if (matchingTimezone) {
            baseTimezoneSelect.value = userTimezone;
        } else {
            // Fallback to a common timezone based on rough location
            const now = new Date();
            const utcOffset = now.getTimezoneOffset() / -60;
            
            if (utcOffset >= -8 && utcOffset <= -5) {
                baseTimezoneSelect.value = 'America/New_York';
            } else if (utcOffset >= 0 && utcOffset <= 2) {
                baseTimezoneSelect.value = 'Europe/London';
            } else {
                baseTimezoneSelect.value = 'America/New_York'; // Default fallback
            }
        }
    } catch (e) {
        baseTimezoneSelect.value = 'America/New_York';
    }
}

// Setup event listeners
function setupEventListeners() {
    targetTimezonesSelect.addEventListener('change', addTimezone);
    convertBtn.addEventListener('click', convertTimes);
    shareBtn.addEventListener('click', copyShareLink);
    themeToggle.addEventListener('click', toggleTheme);
    
    // Auto-convert when inputs change (after initial conversion)
    meetingDateInput.addEventListener('change', autoConvert);
    meetingTimeInput.addEventListener('change', autoConvert);
    baseTimezoneSelect.addEventListener('change', autoConvert);
}

// Add timezone to selected list
function addTimezone() {
    const selectedValue = targetTimezonesSelect.value;
    if (!selectedValue) return;
    
    // Check if timezone is already selected
    if (selectedTimezones.includes(selectedValue)) {
        showMessage('This timezone is already added', 'error');
        targetTimezonesSelect.value = '';
        return;
    }
    
    // Check if it's the same as base timezone
    if (selectedValue === baseTimezoneSelect.value) {
        showMessage('This is your base timezone', 'error');
        targetTimezonesSelect.value = '';
        return;
    }
    
    selectedTimezones.push(selectedValue);
    targetTimezonesSelect.value = '';
    renderSelectedTimezones();
    
    // Show success message
    const timezoneInfo = commonTimezones.find(tz => tz.value === selectedValue);
    showMessage(`Added ${timezoneInfo.label}`, 'success');
}

// Remove timezone from selected list
function removeTimezone(timezone) {
    selectedTimezones = selectedTimezones.filter(tz => tz !== timezone);
    renderSelectedTimezones();
}

// Add multiple timezones from quick select
function addQuickSelectZones(zonesString) {
    if (!zonesString) return;
    
    const zones = zonesString.split(',').map(zone => zone.trim());
    const baseTimezone = baseTimezoneSelect.value;
    let addedCount = 0;
    let skippedCount = 0;
    
    zones.forEach(zone => {
        // Check if timezone exists in our list
        const timezoneExists = commonTimezones.some(tz => tz.value === zone);
        if (!timezoneExists) return;
        
        // Skip if it's the base timezone
        if (zone === baseTimezone) {
            skippedCount++;
            return;
        }
        
        // Skip if already selected
        if (selectedTimezones.includes(zone)) {
            skippedCount++;
            return;
        }
        
        selectedTimezones.push(zone);
        addedCount++;
    });
    
    renderSelectedTimezones();
    
    if (addedCount > 0) {
        showMessage(`Added ${addedCount} timezone${addedCount > 1 ? 's' : ''}${skippedCount > 0 ? ` (${skippedCount} skipped)` : ''}`, 'success');
    } else if (skippedCount > 0) {
        showMessage('All selected timezones were already added or are your base timezone', 'error');
    }
}

// Clear all selected timezones
function clearAllTimezones() {
    const count = selectedTimezones.length;
    selectedTimezones = [];
    renderSelectedTimezones();
    
    if (count > 0) {
        showMessage(`Cleared ${count} timezone${count > 1 ? 's' : ''}`, 'success');
        // Hide results if showing
        if (resultsSection.style.display === 'block') {
            resultsSection.style.display = 'none';
        }
    } else {
        showMessage('No timezones to clear', 'error');
    }
}

// Render selected timezones
function renderSelectedTimezones() {
    selectedTimezonesDiv.innerHTML = '';
    
    selectedTimezones.forEach(timezone => {
        const timezoneInfo = commonTimezones.find(tz => tz.value === timezone);
        const tag = document.createElement('div');
        tag.className = 'timezone-tag';
        tag.innerHTML = `
            ${timezoneInfo.label}
            <span class="remove" onclick="removeTimezone('${timezone}')">&times;</span>
        `;
        selectedTimezonesDiv.appendChild(tag);
    });
}

// Convert times
function convertTimes() {
    const date = meetingDateInput.value;
    const time = meetingTimeInput.value;
    const baseTimezone = baseTimezoneSelect.value;
    
    // Validate required fields
    if (!date || !time || !baseTimezone) {
        showMessage('Please fill in all required fields', 'error');
        return;
    }
    
    // Validate date format and check if it's not too far in the past
    const meetingDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time to start of day
    
    if (isNaN(meetingDate.getTime())) {
        showMessage('Please enter a valid date', 'error');
        return;
    }
    
    // Allow meetings up to 1 year in the past (for record keeping)
    const oneYearAgo = new Date(today);
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    
    if (meetingDate < oneYearAgo) {
        showMessage('Meeting date cannot be more than 1 year in the past', 'error');
        return;
    }
    
    // Validate time format (basic check)
    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    if (!timeRegex.test(time)) {
        showMessage('Please enter a valid time in HH:MM format', 'error');
        return;
    }
    
    if (selectedTimezones.length === 0) {
        showMessage('Please add at least one timezone for participants', 'error');
        return;
    }
    
    // Validate timezone exists
    const baseTimezoneExists = commonTimezones.some(tz => tz.value === baseTimezone);
    if (!baseTimezoneExists) {
        showMessage('Selected base timezone is invalid', 'error');
        return;
    }
    
    const meetingDateTime = new Date(`${date}T${time}`);
    const results = [];
    
    // Base timezone (user's timezone)
    const baseTimezoneInfo = commonTimezones.find(tz => tz.value === baseTimezone);
    results.push({
        timezone: baseTimezone,
        label: baseTimezoneInfo.label + ' (Your timezone)',
        dateTime: meetingDateTime,
        isPrimary: true
    });
    
    // Convert to other timezones
    selectedTimezones.forEach(timezone => {
        const timezoneInfo = commonTimezones.find(tz => tz.value === timezone);
        
        // Create a date object representing the meeting time in the base timezone
        const baseDate = new Date(`${date}T${time}`);
        
        // Convert to target timezone
        const convertedTime = new Date(baseDate.toLocaleString("en-US", {timeZone: baseTimezone}));
        const targetTime = new Date(baseDate.getTime() + (baseDate.getTime() - convertedTime.getTime()));
        
        results.push({
            timezone: timezone,
            label: timezoneInfo.label,
            dateTime: targetTime,
            isPrimary: false
        });
    });
    
    displayResults(results, meetingDateTime, baseTimezone);
    resultsSection.style.display = 'block';
    
    // Smooth scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Display converted times
function displayResults(results, originalDateTime, baseTimezone) {
    meetingTimesDiv.innerHTML = '';
    
    // Create a proper datetime string in the base timezone
    const meetingDate = meetingDateInput.value;
    const meetingTime = meetingTimeInput.value;
    
    results.forEach(result => {
        const div = document.createElement('div');
        div.className = `time-result ${result.isPrimary ? 'primary' : ''}`;
        
        // Create a date assuming it's in the base timezone
        const baseDateTimeString = `${meetingDate}T${meetingTime}:00`;
        
        // For the base timezone, use the original input directly
        if (result.isPrimary) {
            const baseDate = new Date(baseDateTimeString);
            
            const formatOptions = {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            };
            
            const dateOptions = {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            };
            
            const formattedTime = baseDate.toLocaleTimeString('en-US', formatOptions);
            const formattedDate = baseDate.toLocaleDateString('en-US', dateOptions);
            
            div.innerHTML = `
                <div class="timezone">${result.label}</div>
                <div class="time">${formattedTime}</div>
                <div class="date">${formattedDate}</div>
            `;
        } else {
            // For other timezones, convert properly
            try {
                // Create a date object that represents the meeting time in the base timezone
                const tempDate = new Date(`${meetingDate}T${meetingTime}:00`);
                
                // Get the timezone offset difference
                const baseOffset = getTimezoneOffset(baseTimezone, tempDate);
                const targetOffset = getTimezoneOffset(result.timezone, tempDate);
                const offsetDiff = targetOffset - baseOffset;
                
                // Apply the offset difference
                const convertedDate = new Date(tempDate.getTime() + offsetDiff);
                
                const formatOptions = {
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: true
                };
                
                const dateOptions = {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                };
                
                const formattedTime = convertedDate.toLocaleTimeString('en-US', formatOptions);
                const formattedDate = convertedDate.toLocaleDateString('en-US', dateOptions);
                
                div.innerHTML = `
                    <div class="timezone">${result.label}</div>
                    <div class="time">${formattedTime}</div>
                    <div class="date">${formattedDate}</div>
                `;
            } catch (error) {
                console.error('Error converting timezone:', error);
                div.innerHTML = `
                    <div class="timezone">${result.label}</div>
                    <div class="time">Error converting time</div>
                    <div class="date">Please try again</div>
                `;
            }
        }
        
        meetingTimesDiv.appendChild(div);
    });
}

// Helper function to get timezone offset in milliseconds
function getTimezoneOffset(timezone, date) {
    try {
        // Get the time in the specified timezone
        const utcTime = date.getTime() + (date.getTimezoneOffset() * 60000);
        const timeInZone = new Date(utcTime + (getTimezoneOffsetMinutes(timezone, date) * 60000));
        return timeInZone.getTime() - utcTime;
    } catch (error) {
        console.error('Error getting timezone offset:', error);
        return 0;
    }
}

// Get timezone offset in minutes using Intl API
function getTimezoneOffsetMinutes(timezone, date) {
    try {
        const utc1 = new Date(date.toLocaleString('en-US', { timeZone: 'UTC' }));
        const utc2 = new Date(date.toLocaleString('en-US', { timeZone: timezone }));
        return (utc2.getTime() - utc1.getTime()) / (1000 * 60);
    } catch (error) {
        console.error('Error getting timezone offset minutes:', error);
        return 0;
    }
}

// Auto-convert if already converted once
function autoConvert() {
    if (resultsSection.style.display === 'block') {
        convertTimes();
    }
}

// Copy share link to clipboard
function copyShareLink() {
    const date = meetingDateInput.value;
    const time = meetingTimeInput.value;
    const baseTimezone = baseTimezoneSelect.value;
    
    if (!date || !time || !baseTimezone || selectedTimezones.length === 0) {
        showMessage('Please convert times first', 'error');
        return;
    }
    
    const params = new URLSearchParams({
        date: date,
        time: time,
        base: baseTimezone,
        zones: selectedTimezones.join(',')
    });
    
    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    
    // Create temporary textarea for copying
    const textArea = document.createElement('textarea');
    textArea.value = shareUrl;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        const result = document.execCommand('copy');
        if (result) {
            showMessage('Share link copied to clipboard!', 'success');
        } else {
            showMessage('Copy failed. Link: ' + shareUrl, 'error');
        }
    } catch (err) {
        showMessage('Copy failed. Link: ' + shareUrl, 'error');
    }
    
    document.body.removeChild(textArea);
}

// Load meeting details from URL parameters
function loadFromURL() {
    const params = new URLSearchParams(window.location.search);
    
    if (params.has('date') && params.has('time') && params.has('base') && params.has('zones')) {
        meetingDateInput.value = params.get('date');
        meetingTimeInput.value = params.get('time');
        baseTimezoneSelect.value = params.get('base');
        
        const zones = params.get('zones').split(',').filter(zone => zone);
        selectedTimezones = zones.filter(zone => 
            commonTimezones.some(tz => tz.value === zone) && 
            zone !== baseTimezoneSelect.value
        );
        
        renderSelectedTimezones();
        
        // Auto-convert after a brief delay to ensure everything is loaded
        setTimeout(() => {
            convertTimes();
        }, 100);
    }
}

// Theme management
function loadTheme() {
    const savedTheme = localStorage.getItem('meeting-timezone-theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
        // Check system preference
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.documentElement.setAttribute('data-theme', 'dark');
        }
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('meeting-timezone-theme', newTheme);
    
    // Update theme-color meta tag
    const themeColor = newTheme === 'dark' ? '#2d3748' : '#667eea';
    document.querySelector('meta[name="theme-color"]').setAttribute('content', themeColor);
}

// Listen for system theme changes
if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addListener(function(e) {
        if (!localStorage.getItem('meeting-timezone-theme')) {
            const newTheme = e.matches ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', newTheme);
        }
    });
}

// Show messages to user
function showMessage(message, type) {
    shareMessage.textContent = message;
    shareMessage.className = `share-message ${type}`;
    
    setTimeout(() => {
        shareMessage.className = 'share-message';
    }, 3000);
}

// Make removeTimezone available globally
window.removeTimezone = removeTimezone;

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
