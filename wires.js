'use strict';
/* Answers of the judge for simulated black phone 2011, one wire cut at a time (2 mm gap). Made by black/boot.py in the main project. `does` is our plain-English reading of them. */
window.WIRES = {
 "none": {
  "name": "No wire cut",
  "does": "Everything works.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": true,
   "volume_down": true,
   "volume_up": true,
   "speaker": true
  },
  "verdict": "PASS",
  "why": null
 },
 "KEY_PWR": {
  "name": "Power button",
  "does": "The power button is dead. If the phone is already on, it stays on. If it's off, it never starts.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": false,
   "volume_down": true,
   "volume_up": true,
   "speaker": true
  },
  "verdict": "FAIL",
  "why": "open circuit on net KEY_PWR between SW1.1 and M.K1a: 2.1 mm of wire 17 missing at (4.8, 98.6)"
 },
 "KEY_PWR_G": {
  "name": "Power button, return wire",
  "does": "Same as the other power button wire: the button is dead.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": false,
   "volume_down": true,
   "volume_up": true,
   "speaker": true
  },
  "verdict": "FAIL",
  "why": "open circuit on net KEY_PWR_G between SW1.2 and M.K1b: 2.1 mm of wire 18 missing at (4.8, 96.1)"
 },
 "KEY_UP": {
  "name": "Volume up",
  "does": "Volume up is dead. Volume down still works.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": true,
   "volume_down": true,
   "volume_up": false,
   "speaker": true
  },
  "verdict": "FAIL",
  "why": "open circuit on net KEY_UP between SW3.1 and M.K3a: 2.1 mm of wire 21 missing at (4.8, 125.6)"
 },
 "KEY_UP_G": {
  "name": "Volume up, return wire",
  "does": "Volume up is dead. Volume down still works.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": true,
   "volume_down": true,
   "volume_up": false,
   "speaker": true
  },
  "verdict": "FAIL",
  "why": "open circuit on net KEY_UP_G between SW3.2 and M.K3b: 2.1 mm of wire 22 missing at (4.8, 123.1)"
 },
 "KEY_DOWN": {
  "name": "Volume down",
  "does": "Volume down is dead. Volume up still works.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": true,
   "volume_down": false,
   "volume_up": true,
   "speaker": true
  },
  "verdict": "FAIL",
  "why": "open circuit on net KEY_DOWN between SW2.1 and M.K2a: 2.1 mm of wire 19 missing at (4.8, 114.6)"
 },
 "KEY_DOWN_G": {
  "name": "Volume down, return wire",
  "does": "Volume down is dead. Volume up still works.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": true,
   "volume_down": false,
   "volume_up": true,
   "speaker": true
  },
  "verdict": "FAIL",
  "why": "open circuit on net KEY_DOWN_G between SW2.2 and M.K2b: 2.1 mm of wire 20 missing at (4.8, 112.1)"
 },
 "SPK_P": {
  "name": "Speaker",
  "does": "The phone goes silent. Messages still arrive.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": true,
   "volume_down": true,
   "volume_up": true,
   "speaker": false
  },
  "verdict": "FAIL",
  "why": "open circuit on net SPK_P between LS1.+ and M.SPK+: 2.0 mm of wire 12 missing at (24.8, 52.6)"
 },
 "SPK_N": {
  "name": "Speaker, return wire",
  "does": "The phone goes silent. Messages still arrive.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": true,
   "volume_down": true,
   "volume_up": true,
   "speaker": false
  },
  "verdict": "FAIL",
  "why": "open circuit on net SPK_N between LS1.- and M.SPK-: 2.1 mm of wire 13 missing at (19.2, 52.8)"
 },
 "VIB": {
  "name": "Vibration",
  "does": "It no longer buzzes. Only devices that can vibrate show the difference.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": true,
   "volume_down": true,
   "volume_up": true,
   "speaker": true
  },
  "verdict": "FAIL",
  "why": "open circuit on net VIB between MOT.+ and M.VIB+: 2.1 mm of wire 14 missing at (63.5, 48.4)"
 },
 "EAR_P": {
  "name": "Earpiece",
  "does": "You could not hear someone on a call. This version makes no calls, so you will not notice.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": true,
   "volume_down": true,
   "volume_up": true,
   "speaker": true
  },
  "verdict": "FAIL",
  "why": "open circuit on net EAR_P between EAR.+ and M.EAR+: 2.0 mm of wire 15 missing at (59.6, 135.6)"
 },
 "EAR_N": {
  "name": "Earpiece, return wire",
  "does": "You could not hear someone on a call. This version makes no calls, so you will not notice.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": true,
   "volume_down": true,
   "volume_up": true,
   "speaker": true
  },
  "verdict": "FAIL",
  "why": "open circuit on net EAR_N between EAR.- and M.EAR-: 2.0 mm of wire 16 missing at (55.6, 135.6)"
 },
 "MIC_P": {
  "name": "Microphone",
  "does": "Nobody could hear you on a call. This version makes no calls, so you will not notice.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": true,
   "volume_down": true,
   "volume_up": true,
   "speaker": true
  },
  "verdict": "FAIL",
  "why": "open circuit on net MIC_P between D.MIC+ and M.MIC+: 2.0 mm of wire 0 missing at (48.6, 50.0)"
 },
 "MIC_N": {
  "name": "Microphone, return wire",
  "does": "Nobody could hear you on a call. This version makes no calls, so you will not notice.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": true,
   "volume_down": true,
   "volume_up": true,
   "speaker": true
  },
  "verdict": "FAIL",
  "why": "open circuit on net MIC_N between D.MIC- and M.MIC-: 2.0 mm of wire 1 missing at (46.9, 50.2)"
 },
 "VBUS": {
  "name": "Charging",
  "does": "It would not charge. Here the battery never runs down, so you will not notice.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": true,
   "volume_down": true,
   "volume_up": true,
   "speaker": true
  },
  "verdict": "FAIL",
  "why": "open circuit on net VBUS between D.VBUS and M.VBUS: 2.1 mm of wire 7 missing at (33.0, 52.8)"
 },
 "GND": {
  "name": "Charging, return wire",
  "does": "It would not charge, and USB would stop. You will not notice here.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": true,
   "volume_down": true,
   "volume_up": true,
   "speaker": true
  },
  "verdict": "FAIL",
  "why": "open circuit on net GND between D.GND and M.GND: 2.0 mm of wire 9 missing at (56.0, 50.2)"
 },
 "CC1": {
  "name": "USB plug sensor 1",
  "does": "A USB-C charger might not switch on with the plug one way up. You will not notice here.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": true,
   "volume_down": true,
   "volume_up": true,
   "speaker": true
  },
  "verdict": "FAIL",
  "why": "open circuit on net CC1 between D.CC1 and M.CC1: 1.9 mm of wire 2 missing at (45.0, 50.2)"
 },
 "CC2": {
  "name": "USB plug sensor 2",
  "does": "A USB-C charger might not switch on with the plug the other way up. You will not notice here.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": true,
   "volume_down": true,
   "volume_up": true,
   "speaker": true
  },
  "verdict": "FAIL",
  "why": "open circuit on net CC2 between D.CC2 and M.CC2: 2.0 mm of wire 5 missing at (39.6, 50.8)"
 },
 "USB_DP": {
  "name": "USB data",
  "does": "No data over the cable. You will not notice here.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": true,
   "volume_down": true,
   "volume_up": true,
   "speaker": true
  },
  "verdict": "FAIL",
  "why": "open circuit on net USB_DP between D.D+ and M.D+: 2.0 mm of wire 3 missing at (43.2, 50.5)"
 },
 "USB_DM": {
  "name": "USB data, second wire",
  "does": "No data over the cable. You will not notice here.",
  "gate": {
   "supply_V": 3.62,
   "supply_ok": true,
   "power_key": true,
   "volume_down": true,
   "volume_up": true,
   "speaker": true
  },
  "verdict": "FAIL",
  "why": "open circuit on net USB_DM between D.D- and M.D-: 2.0 mm of wire 4 missing at (41.5, 50.5)"
 },
 "__unplug": {
  "name": "Battery not plugged in",
  "does": "No power at all. Nothing works until it is plugged in.",
  "gate": {
   "supply_V": null,
   "supply_ok": false,
   "power_key": true,
   "volume_down": true,
   "volume_up": true,
   "speaker": true
  },
  "verdict": "FAIL",
  "why": "the battery plug is not pushed in: no supply"
 }
};
