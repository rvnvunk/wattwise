// Shared data for WattWise.
// All numbers are typical estimates. Users can edit watts, hours and the rate.

const APPLIANCES = [
  { id: "laptop", name: "Laptop", watts: 60 },
  { id: "desktop", name: "Desktop PC", watts: 250 },
  { id: "monitor", name: "Monitor", watts: 30 },
  { id: "lamp", name: "Desk lamp (LED)", watts: 8 },
  { id: "phone", name: "Phone charger", watts: 10 },
  { id: "fridge", name: "Mini fridge", watts: 50 },
  { id: "kettle", name: "Electric kettle", watts: 1500 },
  { id: "dryer", name: "Hair dryer", watts: 1200 },
  { id: "heater", name: "Electric heater", watts: 1000 },
  { id: "fan", name: "Electric fan", watts: 40 },
  { id: "blanket", name: "Electric blanket", watts: 80 },
  { id: "speaker", name: "Speaker / console", watts: 100 },
  { id: "custom", name: "Other (custom)", watts: 50 }
];

// Default habits for the weekly tracker.
// kwh = rough energy saved per day when the habit is done.
const DEFAULT_HABITS = [
  { id: "h1", text: "Unplug chargers when not charging", kwh: 0.05 },
  { id: "h2", text: "Turn off the monitor and PC when leaving", kwh: 0.4 },
  { id: "h3", text: "Use the heater under 2 hours", kwh: 1.0 },
  { id: "h4", text: "Boil only the water I need", kwh: 0.1 },
  { id: "h5", text: "Turn off lights when leaving the room", kwh: 0.05 }
];

const TIPS = [
  { id: "t1", cat: "Heating & Cooling", title: "Wear layers before using the heater", body: "An electric heater can use 1000 W or more. A warm hoodie and socks can cut heater time by an hour a day.", kwh: 1.0 },
  { id: "t2", cat: "Heating & Cooling", title: "Use an electric blanket instead of a room heater", body: "A blanket uses about 80 W, while a room heater uses over 1000 W. Warm yourself, not the whole room.", kwh: 1.5 },
  { id: "t3", cat: "Heating & Cooling", title: "Close the window while heating or cooling", body: "Open windows let warm or cool air escape, so your device works longer for the same comfort.", kwh: 0.5 },
  { id: "t4", cat: "Devices", title: "Turn on power saving mode on your laptop", body: "Lower screen brightness and sleep settings reduce use during long study sessions.", kwh: 0.1 },
  { id: "t5", cat: "Devices", title: "Use a multi-tap with a switch", body: "Many devices use standby power. One switch turns them all off when you leave.", kwh: 0.2 },
  { id: "t6", cat: "Devices", title: "Shut down your desktop at night", body: "A desktop left on overnight can waste around 1 kWh. Shut down or use sleep mode.", kwh: 0.8 },
  { id: "t7", cat: "Kitchen", title: "Boil only the water you need", body: "Filling the kettle to the top for one cup of ramen wastes energy and time.", kwh: 0.1 },
  { id: "t8", cat: "Kitchen", title: "Keep the mini fridge door closed", body: "Decide what you want before opening it. Also leave space behind the fridge for airflow.", kwh: 0.1 },
  { id: "t9", cat: "Lighting", title: "Switch to LED bulbs", body: "An LED desk lamp uses about 8 W, much less than older bulbs with the same brightness.", kwh: 0.1 },
  { id: "t10", cat: "Lighting", title: "Use daylight while studying", body: "Sit near the window during the day and turn on the lamp only when it gets dark.", kwh: 0.05 },
  { id: "t11", cat: "Devices", title: "Unplug chargers after charging", body: "Chargers left in the outlet still draw a small amount of power all day.", kwh: 0.05 },
  { id: "t12", cat: "Lighting", title: "Turn off lights when you leave", body: "Even a short trip to the library is a good time to turn off the lights.", kwh: 0.05 }
];

// Defaults for cost and CO2 estimates.
const DEFAULT_RATE = 150;      // KRW per kWh (approximate, editable)
const CO2_PER_KWH = 0.46;      // kg CO2 per kWh (approximate Korean grid average)
