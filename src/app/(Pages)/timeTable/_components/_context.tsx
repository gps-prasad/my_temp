'use client'
import { addDays, startOfWeek, subDays } from "date-fns";
import React, { createContext, Dispatch, RefObject, SetStateAction, useContext, useEffect, useRef, useState } from "react";

const data:SchoolSchedule = {
  schoolStartTime: "08:00",
  schoolEndTime: "15:00",
  breaks: [
  { type: "break", "label": "Assembly", "startTime": "08:00", "endTime": "08:30" },
  { type: "break", "label": "Quick break", "startTime": "09:40", "endTime": "09:50" },
  { type: "break", "label": "Lunch break", "startTime": "12:30", "endTime": "13:00" },
  ],
  weekSchedule:  [
      { "name": "Monday", "isHoliday": false },
      { "name": "Tuesday", "isHoliday": false },
      { "name": "Wednesday", "isHoliday": false },
      { "name": "Thursday", "isHoliday": false },
      { "name": "Friday", "isHoliday": false },
      { "name": "Saturday", "isHoliday": true, "holidayLabel": "Weekend" },
      { "name": "Sunday", "isHoliday": true, "holidayLabel": "Weekend" }
    ],
};

const teacherConfigData: ScheduleData = {
  weekStartDate: "2025-07-14T00:00:00",
  weekEndDate: "2025-07-20T00:00:00",
  subjects: {
    "7502b16e-0727-4ce9-a0e0-88e965036b95": {
      "id": "13c088ea-2a66-4567-964e-684a29f3ce97",
      "code": "MATH101",
      "name": "Mathematics",
      "color": "#C7D2FE",  // Light Indigo
      "chapter": "Chapter of Mathematics"
    },
    "f579478b-286b-4626-905e-6581dc38a08a": {
      "id": "8e33de32-2160-41ca-8323-49777a58d948",
      "code": "SCI201",
      "name": "Science",
      "color": "#BAE6FD",  // Light Sky Blue
      "chapter": "Chapter of Science"
    },
    "418c73f4-b8d0-4ff4-aae9-24a307e6459a": {
      "id": "e1de0e09-a326-4d0b-bda4-de2c1882aa98",
      "code": "ENG301",
      "name": "English",
      "color": "#E6E6FA",
      "chapter": "Chapter of English"
    },
    "242083d0-0f3a-4f09-9f53-b9cd878aba89": {
      "id": "e8d4e2c4-7260-4df1-a7f5-b8afc5d73451",
      "code": "HIST101",
      "name": "History",
      "color": "#BBF7D0",  // Mint Green
      "chapter": "Chapter of History"
    },
    "0c3671b7-d7db-4957-81b0-54f400bbdd03": {
      "id": "8e1b229f-c7cc-4d79-8be9-bceb90aeb3f3",
      "code": "PHYS101",
      "name": "Physics",
      "color": "#FBCFE8",  // Light Pink
      "chapter": "Chapter of Physics"
    },
    "629e7eea-a98c-49f0-99d0-3b63a40cb381": {
      "id": "bbb535d1-3fba-4707-a306-290d872ecdd8",
      "code": "CHEM101",
      "name": "Chemistry",
      "color": "#FECDD3",  // Light Rose
      "chapter": "Chapter of Chemistry"
    },
    "8e23a138-c7f3-4131-afc9-5879168d611e": {
      "id": "27102ef5-4b3a-47b0-8089-c88f6a97ee43",
      "code": "BIO101",
      "name": "Biology",
      "color": "#E0E7FF",  // Light Violet
      "chapter": "Chapter of Biology"
    }
  },
  teachers: {
    "f5dd3df4-fc69-4d74-9cc3-30e5b0de2d78": {
      "id": "70baf607-5229-4ac5-a689-fb78e66a90e3",
      "name": "Dr. Lee",
      "title": "Dr.",
      "email": "lee@school.edu"
    },
    "8a07959d-0116-4ca6-ad87-6c1863fee553": {
      "id": "54663d02-bdb9-4e54-9654-3f87ad88fc5a",
      "name": "Mrs. Johnson",
      "title": "Mrs.",
      "email": "johnson@school.edu"
    },
    "d702d41e-d267-4be5-abc2-5a8b85c179c3": {
      "id": "8933f8f9-ae36-40a1-8385-2ce0f6eab6ff",
      "name": "Mr. Smith",
      "title": "Mr.",
      "email": "smith@school.edu"
    },
    "e6f84e43-f52b-483a-9a3a-b620040e0db8": {
      "id": "e73ed625-ed0f-4edd-b651-fabd705a8da3",
      "name": "Ms. Garcia",
      "title": "Ms.",
      "email": "garcia@school.edu"
    },
    "7044b536-bb05-4102-aa7b-b30bf78971b4": {
      "id": "65a1ed53-6cdb-44f2-a074-473a4ed5f26b",
      "name": "Mr. Brown",
      "title": "Mr.",
      "email": "brown@school.edu"
    },
    "024f6039-8a61-4f5b-b319-a1360861e52c": {
      "id": "085bda5e-1054-444d-96f4-e53ef07604b1",
      "name": "Dr. Adams",
      "title": "Dr.",
      "email": "adams@school.edu"
    },
    "ce34785e-e3b1-4fa2-9cc1-2c0e0a499df8": {
      "id": "88c898d6-ed81-4191-933d-9a3515615779",
      "name": "Ms. Clark",
      "title": "Ms.",
      "email": "clark@school.edu"
    }
  },
  rooms: {
    "0746d04d-c71a-40b2-a2c6-516033141ef2": {
      "id": "a83716ba-3af8-4308-9548-ba1435dcdcb0",
      "name": "Room 101",
      "capacity": 30
    },
    "599cc557-82bc-45e1-8b2c-0dd6a5fec534": {
      "id": "77236136-ce76-4049-98a6-950c5b4036c9",
      "name": "Science Lab",
      "capacity": 30
    },
    "0f660f31-302d-4089-8912-5591c2df1a01": {
      "id": "05a94e40-5353-4cec-8811-64db66c89cd9",
      "name": "Room 203",
      "capacity": 30
    },
    "9392db37-2254-4593-94a0-8dd0616db076": {
      "id": "c8ef3a75-c33f-4119-98ff-5b70a337828e",
      "name": "Language Lab",
      "capacity": 30
    },
    "844a14f7-bb05-409f-b41d-6ca8f001a5a5": {
      "id": "46176f18-f12a-44e7-950d-511c08d409d6",
      "name": "Main Hall",
      "capacity": 30
    }
  },
  schedulePeriods: {
  'fdf47ac5-360d-4dff-8d27-4cb8f9748fb8': {
    'id': 'fdf47ac5-360d-4dff-8d27-4cb8f9748fb8',
    'dayOfWeek': 'monday',
    'periodNumber': 1,
    'startTime': '08:30',
    'endTime': '09:40',
    'subjectId': '8e23a138-c7f3-4131-afc9-5879168d611e',
    'teacherId': '8a07959d-0116-4ca6-ad87-6c1863fee553',
    'roomId': '599cc557-82bc-45e1-8b2c-0dd6a5fec534'
  },
  '704a6a04-8965-4c4a-8162-0e75fb9659f4': {
    'id': '704a6a04-8965-4c4a-8162-0e75fb9659f4',
    'dayOfWeek': 'monday',
    'periodNumber': 3,
    'startTime': '09:50',
    'endTime': '10:20',
    'subjectId': 'f579478b-286b-4626-905e-6581dc38a08a',
    'teacherId': '7044b536-bb05-4102-aa7b-b30bf78971b4',
    'roomId': '9392db37-2254-4593-94a0-8dd0616db076'
  },
  '93967cf0-1566-40b0-aca8-941727a99157': {
    'id': '93967cf0-1566-40b0-aca8-941727a99157',
    'dayOfWeek': 'monday',
    'periodNumber': 4,
    'startTime': '10:10',
    'endTime': '11:00',
    'subjectId': '0c3671b7-d7db-4957-81b0-54f400bbdd03',
    'teacherId': 'e6f84e43-f52b-483a-9a3a-b620040e0db8',
    'roomId': '844a14f7-bb05-409f-b41d-6ca8f001a5a5'
  },
  '8b560851-630b-4def-82e0-34a1ffdc8ee3': {
    'id': '8b560851-630b-4def-82e0-34a1ffdc8ee3',
    'dayOfWeek': 'monday',
    'periodNumber': 5,
    'startTime': '11:00',
    'endTime': '11:40',
    'subjectId': '629e7eea-a98c-49f0-99d0-3b63a40cb381',
    'teacherId': '024f6039-8a61-4f5b-b319-a1360861e52c',
    'roomId': '0746d04d-c71a-40b2-a2c6-516033141ef2'
  },
  '8c50c923-3ab0-4440-8811-6a40e305304d': {
    'id': '8c50c923-3ab0-4440-8811-6a40e305304d',
    'dayOfWeek': 'monday',
    'periodNumber': 6,
    'startTime': '11:30',
    'endTime': '12:20',
    'subjectId': '242083d0-0f3a-4f09-9f53-b9cd878aba89',
    'teacherId': 'ce34785e-e3b1-4fa2-9cc1-2c0e0a499df8',
    'roomId': '599cc557-82bc-45e1-8b2c-0dd6a5fec534'
  },
  '0514a3c4-b820-4b88-9d62-606ed14b4d0b': {
    'id': '0514a3c4-b820-4b88-9d62-606ed14b4d0b',
    'dayOfWeek': 'monday',
    'periodNumber': 7,
    'startTime': '13:00',
    'endTime': '13:50',
    'subjectId': 'f579478b-286b-4626-905e-6581dc38a08a',
    'teacherId': 'f5dd3df4-fc69-4d74-9cc3-30e5b0de2d78',
    'roomId': '0f660f31-302d-4089-8912-5591c2df1a01'
  },
  '417dff0e-5d4b-4f40-8fb8-523d4163865': {
    'id': '417dff0e-5d4b-4f40-8fb8-523d4163865b',
    'dayOfWeek': 'monday',
    'periodNumber': 8,
    'startTime': '13:15',
    'endTime': '14:10',
    'subjectId': '418c73f4-b8d0-4ff4-aae9-24a307e6459a',
    'teacherId': '8a07959d-0116-4ca6-ad87-6c1863fee553',
    'roomId': '9392db37-2254-4593-94a0-8dd0616db076'
  },
  '417dff0e-5d4b-4f40-8fb8-523d4163865b': {
    'id': '417dff0e-5d4b-4f40-8fb8-523d4163865b',
    'dayOfWeek': 'monday',
    'periodNumber': 8,
    'startTime': '13:20',
    'endTime': '14:30',
    'subjectId': '418c73f4-b8d0-4ff4-aae9-24a307e6459a',
    'teacherId': '8a07959d-0116-4ca6-ad87-6c1863fee553',
    'roomId': '9392db37-2254-4593-94a0-8dd0616db076'
  },
  'd960a7b3-720e-49b1-9157-ff2aa8d6b49c': {
    'id': 'd960a7b3-720e-49b1-9157-ff2aa8d6b49c',
    'dayOfWeek': 'tuesday',
    'periodNumber': 1,
    'startTime': '08:30',
    'endTime': '09:10',
    'subjectId': '8e23a138-c7f3-4131-afc9-5879168d611e',
    'teacherId': '8a07959d-0116-4ca6-ad87-6c1863fee553',
    'roomId': '599cc557-82bc-45e1-8b2c-0dd6a5fec534'
  },
  '6eac24f6-acc7-4a47-a8e3-df89b293ce85': {
    'id': '6eac24f6-acc7-4a47-a8e3-df89b293ce85',
    'dayOfWeek': 'tuesday',
    'periodNumber': 2,
    'startTime': '09:10',
    'endTime': '09:40',
    'subjectId': '8e23a138-c7f3-4131-afc9-5879168d611e',
    'teacherId': 'd702d41e-d267-4be5-abc2-5a8b85c179c3',
    'roomId': '0f660f31-302d-4089-8912-5591c2df1a01'
  },
  'e7a13420-f5e8-4974-a924-d6e201d72656': {
    'id': 'e7a13420-f5e8-4974-a924-d6e201d72656',
    'dayOfWeek': 'tuesday',
    'periodNumber': 3,
    'startTime': '09:50',
    'endTime': '10:30',
    'subjectId': 'f579478b-286b-4626-905e-6581dc38a08a',
    'teacherId': 'e6f84e43-f52b-483a-9a3a-b620040e0db8',
    'roomId': '9392db37-2254-4593-94a0-8dd0616db076'
  },
  '4e5ca2b9-0e9d-43b2-b182-7588c75ba386': {
    'id': '4e5ca2b9-0e9d-43b2-b182-7588c75ba386',
    'dayOfWeek': 'tuesday',
    'periodNumber': 4,
    'startTime': '10:30',
    'endTime': '11:10',
    'subjectId': '0c3671b7-d7db-4957-81b0-54f400bbdd03',
    'teacherId': '7044b536-bb05-4102-aa7b-b30bf78971b4',
    'roomId': '844a14f7-bb05-409f-b41d-6ca8f001a5a5'
  },
  '2e8dc8c5-fb89-440b-a12e-746ed330dab0': {
    'id': '2e8dc8c5-fb89-440b-a12e-746ed330dab0',
    'dayOfWeek': 'tuesday',
    'periodNumber': 5,
    'startTime': '11:10',
    'endTime': '11:50',
    'subjectId': '629e7eea-a98c-49f0-99d0-3b63a40cb381',
    'teacherId': '024f6039-8a61-4f5b-b319-a1360861e52c',
    'roomId': '0746d04d-c71a-40b2-a2c6-516033141ef2'
  },
  '108c39f4-bdc4-4f3c-9b58-df6812b7b7ba': {
    'id': '108c39f4-bdc4-4f3c-9b58-df6812b7b7ba',
    'dayOfWeek': 'tuesday',
    'periodNumber': 6,
    'startTime': '11:50',
    'endTime': '12:30',
    'subjectId': '242083d0-0f3a-4f09-9f53-b9cd878aba89',
    'teacherId': 'ce34785e-e3b1-4fa2-9cc1-2c0e0a499df8',
    'roomId': '599cc557-82bc-45e1-8b2c-0dd6a5fec534'
  },
  '997023a2-e6b7-49a9-8dfa-c1a449e69754': {
    'id': '997023a2-e6b7-49a9-8dfa-c1a449e69754',
    'dayOfWeek': 'tuesday',
    'periodNumber': 7,
    'startTime': '13:00',
    'endTime': '13:40',
    'subjectId': '8e23a138-c7f3-4131-afc9-5879168d611e',
    'teacherId': 'f5dd3df4-fc69-4d74-9cc3-30e5b0de2d78',
    'roomId': '0f660f31-302d-4089-8912-5591c2df1a01'
  },
  'd44f5522-7cbe-4754-8b88-c6dffc143212': {
    'id': 'd44f5522-7cbe-4754-8b88-c6dffc143212',
    'dayOfWeek': 'tuesday',
    'periodNumber': 8,
    'startTime': '13:40',
    'endTime': '14:20',
    'subjectId': 'f579478b-286b-4626-905e-6581dc38a08a',
    'teacherId': '8a07959d-0116-4ca6-ad87-6c1863fee553',
    'roomId': '9392db37-2254-4593-94a0-8dd0616db076'
  },
  'c396cf01-127a-47e8-9486-617ed2767276': {
    'id': 'c396cf01-127a-47e8-9486-617ed2767276',
    'dayOfWeek': 'wednesday',
    'periodNumber': 1,
    'startTime': '08:30',
    'endTime': '09:10',
    'subjectId': '242083d0-0f3a-4f09-9f53-b9cd878aba89',
    'teacherId': '8a07959d-0116-4ca6-ad87-6c1863fee553',
    'roomId': '599cc557-82bc-45e1-8b2c-0dd6a5fec534'
  },
  '4d1dab8b-dc43-442d-8686-fa7b21001c91': {
    'id': '4d1dab8b-dc43-442d-8686-fa7b21001c91',
    'dayOfWeek': 'wednesday',
    'periodNumber': 2,
    'startTime': '09:10',
    'endTime': '09:40',
    'subjectId': '242083d0-0f3a-4f09-9f53-b9cd878aba89',
    'teacherId': 'd702d41e-d267-4be5-abc2-5a8b85c179c3',
    'roomId': '0f660f31-302d-4089-8912-5591c2df1a01'
  },
  'fc8f83f2-0bd4-4f87-96ac-1550f914b7cd': {
    'id': 'fc8f83f2-0bd4-4f87-96ac-1550f914b7cd',
    'dayOfWeek': 'wednesday',
    'periodNumber': 3,
    'startTime': '09:50',
    'endTime': '10:30',
    'subjectId': 'f579478b-286b-4626-905e-6581dc38a08a',
    'teacherId': 'e6f84e43-f52b-483a-9a3a-b620040e0db8',
    'roomId': '9392db37-2254-4593-94a0-8dd0616db076'
  },
  '3ba76da5-26ab-4fc5-9b7a-d08c4b48c833': {
    'id': '3ba76da5-26ab-4fc5-9b7a-d08c4b48c833',
    'dayOfWeek': 'wednesday',
    'periodNumber': 4,
    'startTime': '10:30',
    'endTime': '11:10',
    'subjectId': '418c73f4-b8d0-4ff4-aae9-24a307e6459a',
    'teacherId': '7044b536-bb05-4102-aa7b-b30bf78971b4',
    'roomId': '844a14f7-bb05-409f-b41d-6ca8f001a5a5'
  },
  '90f53f99-052d-4276-a3c9-6780c8193aa2': {
    'id': '90f53f99-052d-4276-a3c9-6780c8193aa2',
    'dayOfWeek': 'wednesday',
    'periodNumber': 5,
    'startTime': '11:10',
    'endTime': '11:50',
    'subjectId': '0c3671b7-d7db-4957-81b0-54f400bbdd03',
    'teacherId': '024f6039-8a61-4f5b-b319-a1360861e52c',
    'roomId': '0746d04d-c71a-40b2-a2c6-516033141ef2'
  },
  '5a46c364-5af5-44ae-b3f9-e4553eacf7bb': {
    'id': '5a46c364-5af5-44ae-b3f9-e4553eacf7bb',
    'dayOfWeek': 'wednesday',
    'periodNumber': 6,
    'startTime': '11:50',
    'endTime': '12:30',
    'subjectId': '242083d0-0f3a-4f09-9f53-b9cd878aba89',
    'teacherId': 'ce34785e-e3b1-4fa2-9cc1-2c0e0a499df8',
    'roomId': '599cc557-82bc-45e1-8b2c-0dd6a5fec534'
  },
  '3ae17d58-73ca-483f-a27d-06f22db798f9': {
    'id': '3ae17d58-73ca-483f-a27d-06f22db798f9',
    'dayOfWeek': 'wednesday',
    'periodNumber': 7,
    'startTime': '13:00',
    'endTime': '13:40',
    'subjectId': '8e23a138-c7f3-4131-afc9-5879168d611e',
    'teacherId': 'f5dd3df4-fc69-4d74-9cc3-30e5b0de2d78',
    'roomId': '0f660f31-302d-4089-8912-5591c2df1a01'
  },
  '7ebaf4c5-c526-491d-8275-e0f344ba06b4': {
    'id': '7ebaf4c5-c526-491d-8275-e0f344ba06b4',
    'dayOfWeek': 'wednesday',
    'periodNumber': 8,
    'startTime': '13:40',
    'endTime': '14:20',
    'subjectId': '7502b16e-0727-4ce9-a0e0-88e965036b95',
    'teacherId': '8a07959d-0116-4ca6-ad87-6c1863fee553',
    'roomId': '9392db37-2254-4593-94a0-8dd0616db076'
  },
  '4b2cbbed-80f7-4f23-87be-41cf79817224': {
    'id': '4b2cbbed-80f7-4f23-87be-41cf79817224',
    'dayOfWeek': 'thursday',
    'periodNumber': 1,
    'startTime': '08:30',
    'endTime': '09:10',
    'subjectId': '629e7eea-a98c-49f0-99d0-3b63a40cb381',
    'teacherId': '8a07959d-0116-4ca6-ad87-6c1863fee553',
    'roomId': '599cc557-82bc-45e1-8b2c-0dd6a5fec534'
  },
  '4344e2fc-4610-463f-8c35-39737ebfe78b': {
    'id': '4344e2fc-4610-463f-8c35-39737ebfe78b',
    'dayOfWeek': 'thursday',
    'periodNumber': 2,
    'startTime': '09:10',
    'endTime': '09:40',
    'subjectId': '629e7eea-a98c-49f0-99d0-3b63a40cb381',
    'teacherId': 'd702d41e-d267-4be5-abc2-5a8b85c179c3',
    'roomId': '0f660f31-302d-4089-8912-5591c2df1a01'
  },
  '6ad86e31-3d8f-48db-84a8-39e9859c4cfc': {
    'id': '6ad86e31-3d8f-48db-84a8-39e9859c4cfc',
    'dayOfWeek': 'thursday',
    'periodNumber': 3,
    'startTime': '09:50',
    'endTime': '10:30',
    'subjectId': '7502b16e-0727-4ce9-a0e0-88e965036b95',
    'teacherId': 'e6f84e43-f52b-483a-9a3a-b620040e0db8',
    'roomId': '9392db37-2254-4593-94a0-8dd0616db076'
  },
  'ab70e1a6-93a3-494d-be12-4c2733843ab8': {
    'id': 'ab70e1a6-93a3-494d-be12-4c2733843ab8',
    'dayOfWeek': 'thursday',
    'periodNumber': 4,
    'startTime': '10:30',
    'endTime': '11:10',
    'subjectId': '629e7eea-a98c-49f0-99d0-3b63a40cb381',
    'teacherId': '7044b536-bb05-4102-aa7b-b30bf78971b4',
    'roomId': '844a14f7-bb05-409f-b41d-6ca8f001a5a5'
  },
  'e10c6913-b5f6-4017-8d21-f4c5b9b50bb7': {
    'id': 'e10c6913-b5f6-4017-8d21-f4c5b9b50bb7',
    'dayOfWeek': 'thursday',
    'periodNumber': 5,
    'startTime': '11:10',
    'endTime': '11:50',
    'subjectId': '418c73f4-b8d0-4ff4-aae9-24a307e6459a',
    'teacherId': '024f6039-8a61-4f5b-b319-a1360861e52c',
    'roomId': '0746d04d-c71a-40b2-a2c6-516033141ef2'
  },
  'fad8c29d-d235-4536-925c-a6f8b13eb424': {
    'id': 'fad8c29d-d235-4536-925c-a6f8b13eb424',
    'dayOfWeek': 'thursday',
    'periodNumber': 6,
    'startTime': '11:50',
    'endTime': '12:30',
    'subjectId': '8e23a138-c7f3-4131-afc9-5879168d611e',
    'teacherId': 'ce34785e-e3b1-4fa2-9cc1-2c0e0a499df8',
    'roomId': '599cc557-82bc-45e1-8b2c-0dd6a5fec534'
  },
  '7eeecf2a-242c-4d14-a060-6ba9645f64b2': {
    'id': '7eeecf2a-242c-4d14-a060-6ba9645f64b2',
    'dayOfWeek': 'thursday',
    'periodNumber': 7,
    'startTime': '13:00',
    'endTime': '13:40',
    'subjectId': '242083d0-0f3a-4f09-9f53-b9cd878aba89',
    'teacherId': 'f5dd3df4-fc69-4d74-9cc3-30e5b0de2d78',
    'roomId': '0f660f31-302d-4089-8912-5591c2df1a01'
  },
  'cf04ed85-db68-4aac-b6f1-9dbb983b4c7a': {
    'id': 'cf04ed85-db68-4aac-b6f1-9dbb983b4c7a',
    'dayOfWeek': 'thursday',
    'periodNumber': 8,
    'startTime': '13:40',
    'endTime': '14:20',
    'subjectId': '242083d0-0f3a-4f09-9f53-b9cd878aba89',
    'teacherId': '8a07959d-0116-4ca6-ad87-6c1863fee553',
    'roomId': '9392db37-2254-4593-94a0-8dd0616db076'
  },
  'cbd6187e-2d06-48f7-88a2-49e78aeb3759': {
    'id': 'cbd6187e-2d06-48f7-88a2-49e78aeb3759',
    'dayOfWeek': 'friday',
    'periodNumber': 1,
    'startTime': '08:30',
    'endTime': '09:10',
    'subjectId': '418c73f4-b8d0-4ff4-aae9-24a307e6459a',
    'teacherId': '8a07959d-0116-4ca6-ad87-6c1863fee553',
    'roomId': '599cc557-82bc-45e1-8b2c-0dd6a5fec534'
  },
  'f3bae654-dda7-45de-97de-9cdec2fd7001': {
    'id': 'f3bae654-dda7-45de-97de-9cdec2fd7001',
    'dayOfWeek': 'friday',
    'periodNumber': 2,
    'startTime': '09:10',
    'endTime': '09:40',
    'subjectId': '8e23a138-c7f3-4131-afc9-5879168d611e',
    'teacherId': 'd702d41e-d267-4be5-abc2-5a8b85c179c3',
    'roomId': '0f660f31-302d-4089-8912-5591c2df1a01'
  },
  '6cb9e110-62bd-4d2c-9191-54b3e7195d0d': {
    'id': '6cb9e110-62bd-4d2c-9191-54b3e7195d0d',
    'dayOfWeek': 'friday',
    'periodNumber': 3,
    'startTime': '09:50',
    'endTime': '10:30',
    'subjectId': '8e23a138-c7f3-4131-afc9-5879168d611e',
    'teacherId': 'e6f84e43-f52b-483a-9a3a-b620040e0db8',
    'roomId': '9392db37-2254-4593-94a0-8dd0616db076'
  },
  '88735c58-8707-4993-bde6-6308860334ab': {
    'id': '88735c58-8707-4993-bde6-6308860334ab',
    'dayOfWeek': 'friday',
    'periodNumber': 4,
    'startTime': '10:30',
    'endTime': '11:10',
    'subjectId': '0c3671b7-d7db-4957-81b0-54f400bbdd03',
    'teacherId': '7044b536-bb05-4102-aa7b-b30bf78971b4',
    'roomId': '844a14f7-bb05-409f-b41d-6ca8f001a5a5'
  },
  '6907678c-bbfc-4c3f-9c57-97055fc7f72f': {
    'id': '6907678c-bbfc-4c3f-9c57-97055fc7f72f',
    'dayOfWeek': 'friday',
    'periodNumber': 5,
    'startTime': '11:10',
    'endTime': '11:50',
    'subjectId': '629e7eea-a98c-49f0-99d0-3b63a40cb381',
    'teacherId': '024f6039-8a61-4f5b-b319-a1360861e52c',
    'roomId': '0746d04d-c71a-40b2-a2c6-516033141ef2'
  },
  'd2fd44bf-2f71-4868-bb10-99cc18b46d08': {
    'id': 'd2fd44bf-2f71-4868-bb10-99cc18b46d08',
    'dayOfWeek': 'friday',
    'periodNumber': 6,
    'startTime': '11:50',
    'endTime': '12:30',
    'subjectId': '629e7eea-a98c-49f0-99d0-3b63a40cb381',
    'teacherId': 'ce34785e-e3b1-4fa2-9cc1-2c0e0a499df8',
    'roomId': '599cc557-82bc-45e1-8b2c-0dd6a5fec534'
  },
  '7e311c23-e4e2-4f3c-9daa-dbf9fc11442b': {
    'id': '7e311c23-e4e2-4f3c-9daa-dbf9fc11442b',
    'dayOfWeek': 'friday',
    'periodNumber': 7,
    'startTime': '13:00',
    'endTime': '13:40',
    'subjectId': '242083d0-0f3a-4f09-9f53-b9cd878aba89',
    'teacherId': 'f5dd3df4-fc69-4d74-9cc3-30e5b0de2d78',
    'roomId': '0f660f31-302d-4089-8912-5591c2df1a01'
  },
  '4d62c721-6acc-4059-b1bd-96eedd1a4ee5': {
    'id': '4d62c721-6acc-4059-b1bd-96eedd1a4ee5',
    'dayOfWeek': 'friday',
    'periodNumber': 8,
    'startTime': '13:40',
    'endTime': '14:20',
    'subjectId': '629e7eea-a98c-49f0-99d0-3b63a40cb381',
    'teacherId': '8a07959d-0116-4ca6-ad87-6c1863fee553',
    'roomId': '9392db37-2254-4593-94a0-8dd0616db076'
  }
  },
  scheduleOverrides: [
    {
      "id": "2ca32485-5090-4cfb-8e0e-dd4dc2b7b26f",
      "date": "2025-05-08",
      "type": "holiday",
      "name": "Founder's Day",
      "description": "School closed for annual Founder's Day celebration",
      "affectedPeriods": "all"
    },
    {
      "id": "526c9d0d-ad83-4ba3-af69-0c0791c9a5b8",
      "date": "2025-05-09",
      "type": "exam",
      "name": "Math Mid-Term",
      "description": "Mid-term examination for Mathematics",
      "affectedPeriods": [
        1,
        2
      ],
      "examDetails": {
        "subjectId": "7502b16e-0727-4ce9-a0e0-88e965036b95",
        "duration": 90,
        "totalMarks": 50,
        "instructions": "No calculators allowed",
        "venue": "Main Hall"
      }
    }
  ],
};

const studentConfigData: ScheduleData = {
  "weekStartDate": "2025-05-05T00:00:00",
  "weekEndDate": "2025-05-11T00:00:00",
  "subjects": {
    "7502b16e-0727-4ce9-a0e0-88e965036b95": {
      "id": "13c088ea-2a66-4567-964e-684a29f3ce97",
      "code": "MATH101",
      "name": "Mathematics",
      "color": "#8B5CF6",
      "chapter": "Chapter of Mathematics"
    },
    "f579478b-286b-4626-905e-6581dc38a08a": {
      "id": "8e33de32-2160-41ca-8323-49777a58d948",
      "code": "SCI201",
      "name": "Science",
      "color": "#0EA5E9",
      "chapter": "Chapter of Science"
    },
    "418c73f4-b8d0-4ff4-aae9-24a307e6459a": {
      "id": "e1de0e09-a326-4d0b-bda4-de2c1882aa98",
      "code": "ENG301",
      "name": "English",
      "color": "#F97316",
      "chapter": "Chapter of English"
    },
    "242083d0-0f3a-4f09-9f53-b9cd878aba89": {
      "id": "e8d4e2c4-7260-4df1-a7f5-b8afc5d73451",
      "code": "HIST101",
      "name": "History",
      "color": "#10B981",
      "chapter": "Chapter of History"
    },
    "0c3671b7-d7db-4957-81b0-54f400bbdd03": {
      "id": "8e1b229f-c7cc-4d79-8be9-bceb90aeb3f3",
      "code": "PHYS101",
      "name": "Physics",
      "color": "#EC4899",
      "chapter": "Chapter of Physics"
    },
    "629e7eea-a98c-49f0-99d0-3b63a40cb381": {
      "id": "bbb535d1-3fba-4707-a306-290d872ecdd8",
      "code": "CHEM101",
      "name": "Chemistry",
      "color": "#F43F5E",
      "chapter": "Chapter of Chemistry"
    },
    "8e23a138-c7f3-4131-afc9-5879168d611e": {
      "id": "27102ef5-4b3a-47b0-8089-c88f6a97ee43",
      "code": "BIO101",
      "name": "Biology",
      "color": "#6366F1",
      "chapter": "Chapter of Biology"
    }
  },
  "teachers": {
    "f5dd3df4-fc69-4d74-9cc3-30e5b0de2d78": {
      "id": "70baf607-5229-4ac5-a689-fb78e66a90e3",
      "name": "Dr. Lee",
      "title": "Dr.",
      "email": "lee@school.edu"
    },
    "8a07959d-0116-4ca6-ad87-6c1863fee553": {
      "id": "54663d02-bdb9-4e54-9654-3f87ad88fc5a",
      "name": "Mrs. Johnson",
      "title": "Mrs.",
      "email": "johnson@school.edu"
    },
    "d702d41e-d267-4be5-abc2-5a8b85c179c3": {
      "id": "8933f8f9-ae36-40a1-8385-2ce0f6eab6ff",
      "name": "Mr. Smith",
      "title": "Mr.",
      "email": "smith@school.edu"
    },
    "e6f84e43-f52b-483a-9a3a-b620040e0db8": {
      "id": "e73ed625-ed0f-4edd-b651-fabd705a8da3",
      "name": "Ms. Garcia",
      "title": "Ms.",
      "email": "garcia@school.edu"
    },
    "7044b536-bb05-4102-aa7b-b30bf78971b4": {
      "id": "65a1ed53-6cdb-44f2-a074-473a4ed5f26b",
      "name": "Mr. Brown",
      "title": "Mr.",
      "email": "brown@school.edu"
    },
    "024f6039-8a61-4f5b-b319-a1360861e52c": {
      "id": "085bda5e-1054-444d-96f4-e53ef07604b1",
      "name": "Dr. Adams",
      "title": "Dr.",
      "email": "adams@school.edu"
    },
    "ce34785e-e3b1-4fa2-9cc1-2c0e0a499df8": {
      "id": "88c898d6-ed81-4191-933d-9a3515615779",
      "name": "Ms. Clark",
      "title": "Ms.",
      "email": "clark@school.edu"
    }
  },
  "rooms": {
    "0746d04d-c71a-40b2-a2c6-516033141ef2": {
      "id": "a83716ba-3af8-4308-9548-ba1435dcdcb0",
      "name": "Room 101",
      "capacity": 30
    },
    "599cc557-82bc-45e1-8b2c-0dd6a5fec534": {
      "id": "77236136-ce76-4049-98a6-950c5b4036c9",
      "name": "Science Lab",
      "capacity": 30
    },
    "0f660f31-302d-4089-8912-5591c2df1a01": {
      "id": "05a94e40-5353-4cec-8811-64db66c89cd9",
      "name": "Room 203",
      "capacity": 30
    },
    "9392db37-2254-4593-94a0-8dd0616db076": {
      "id": "c8ef3a75-c33f-4119-98ff-5b70a337828e",
      "name": "Language Lab",
      "capacity": 30
    },
    "844a14f7-bb05-409f-b41d-6ca8f001a5a5": {
      "id": "46176f18-f12a-44e7-950d-511c08d409d6",
      "name": "Main Hall",
      "capacity": 30
    }
  },
  "schedulePeriods": {
  "fdf47ac5-360d-4dff-8d27-4cb8f9748fb8": {
      "id": "fdf47ac5-360d-4dff-8d27-4cb8f9748fb8",
      "dayOfWeek": "monday",
      "periodNumber": 1,
      "startTime": "08:30",
      "endTime": "09:40",
      "subjectId": "f579478b-286b-4626-905e-6581dc38a08a",
      "teacherId": "8a07959d-0116-4ca6-ad87-6c1863fee553",
      "roomId": "599cc557-82bc-45e1-8b2c-0dd6a5fec534"
    },
    "704a6a04-8965-4c4a-8162-0e75fb9659f4": {
      "id": "704a6a04-8965-4c4a-8162-0e75fb9659f4",
      "dayOfWeek": "monday",
      "periodNumber": 3,
      "startTime": "09:50",
      "endTime": "10:20",
      "subjectId": "0c3671b7-d7db-4957-81b0-54f400bbdd03",
      "teacherId": "7044b536-bb05-4102-aa7b-b30bf78971b4",
      "roomId": "9392db37-2254-4593-94a0-8dd0616db076"
    },
    "93967cf0-1566-40b0-aca8-941727a99157": {
      "id": "93967cf0-1566-40b0-aca8-941727a99157",
      "dayOfWeek": "monday",
      "periodNumber": 4,
      "startTime": "10:10",
      "endTime": "11:00",
      "subjectId": "242083d0-0f3a-4f09-9f53-b9cd878aba89",
      "teacherId": "e6f84e43-f52b-483a-9a3a-b620040e0db8",
      "roomId": "844a14f7-bb05-409f-b41d-6ca8f001a5a5"
    },
    "8b560851-630b-4def-82e0-34a1ffdc8ee3": {
      "id": "8b560851-630b-4def-82e0-34a1ffdc8ee3",
      "dayOfWeek": "monday",
      "periodNumber": 5,
      "startTime": "11:00",
      "endTime": "11:40",
      "subjectId": "629e7eea-a98c-49f0-99d0-3b63a40cb381",
      "teacherId": "024f6039-8a61-4f5b-b319-a1360861e52c",
      "roomId": "0746d04d-c71a-40b2-a2c6-516033141ef2"
    },
    "8c50c923-3ab0-4440-8811-6a40e305304d": {
      "id": "8c50c923-3ab0-4440-8811-6a40e305304d",
      "dayOfWeek": "monday",
      "periodNumber": 6,
      "startTime": "11:30",
      "endTime": "12:20",
      "subjectId": "8e23a138-c7f3-4131-afc9-5879168d611e",
      "teacherId": "ce34785e-e3b1-4fa2-9cc1-2c0e0a499df8",
      "roomId": "599cc557-82bc-45e1-8b2c-0dd6a5fec534"
    },
    "0514a3c4-b820-4b88-9d62-606ed14b4d0b": {
      "id": "0514a3c4-b820-4b88-9d62-606ed14b4d0b",
      "dayOfWeek": "monday",
      "periodNumber": 7,
      "startTime": "13:00",
      "endTime": "13:50",
      "subjectId": "7502b16e-0727-4ce9-a0e0-88e965036b95",
      "teacherId": "f5dd3df4-fc69-4d74-9cc3-30e5b0de2d78",
      "roomId": "0f660f31-302d-4089-8912-5591c2df1a01"
    },    
    "417dff0e-5d4b-4f40-8fb8-523d4163865": {
      "id": "417dff0e-5d4b-4f40-8fb8-523d4163865b",
      "dayOfWeek": "monday",
      "periodNumber": 8,
      "startTime": "13:15",
      "endTime": "14:10",
      "subjectId": "f579478b-286b-4626-905e-6581dc38a08a",
      "teacherId": "8a07959d-0116-4ca6-ad87-6c1863fee553",
      "roomId": "9392db37-2254-4593-94a0-8dd0616db076"
    },
    "417dff0e-5d4b-4f40-8fb8-523d4163865b": {
      "id": "417dff0e-5d4b-4f40-8fb8-523d4163865b",
      "dayOfWeek": "monday",
      "periodNumber": 8,
      "startTime": "13:20",
      "endTime": "14:30",
      "subjectId": "7502b16e-0727-4ce9-a0e0-88e965036b95",
      "teacherId": "8a07959d-0116-4ca6-ad87-6c1863fee553",
      "roomId": "9392db37-2254-4593-94a0-8dd0616db076"
    },
    "d960a7b3-720e-49b1-9157-ff2aa8d6b49c": {
      "id": "d960a7b3-720e-49b1-9157-ff2aa8d6b49c",
      "dayOfWeek": "tuesday",
      "periodNumber": 1,
      "startTime": "08:30",
      "endTime": "09:10",
      "subjectId": "f579478b-286b-4626-905e-6581dc38a08a",
      "teacherId": "8a07959d-0116-4ca6-ad87-6c1863fee553",
      "roomId": "599cc557-82bc-45e1-8b2c-0dd6a5fec534"
    },
    "6eac24f6-acc7-4a47-a8e3-df89b293ce85": {
      "id": "6eac24f6-acc7-4a47-a8e3-df89b293ce85",
      "dayOfWeek": "tuesday",
      "periodNumber": 2,
      "startTime": "09:10",
      "endTime": "09:40",
      "subjectId": "418c73f4-b8d0-4ff4-aae9-24a307e6459a",
      "teacherId": "d702d41e-d267-4be5-abc2-5a8b85c179c3",
      "roomId": "0f660f31-302d-4089-8912-5591c2df1a01"
    },
    "e7a13420-f5e8-4974-a924-d6e201d72656": {
      "id": "e7a13420-f5e8-4974-a924-d6e201d72656",
      "dayOfWeek": "tuesday",
      "periodNumber": 3,
      "startTime": "09:50",
      "endTime": "10:30",
      "subjectId": "242083d0-0f3a-4f09-9f53-b9cd878aba89",
      "teacherId": "e6f84e43-f52b-483a-9a3a-b620040e0db8",
      "roomId": "9392db37-2254-4593-94a0-8dd0616db076"
    },
    "4e5ca2b9-0e9d-43b2-b182-7588c75ba386": {
      "id": "4e5ca2b9-0e9d-43b2-b182-7588c75ba386",
      "dayOfWeek": "tuesday",
      "periodNumber": 4,
      "startTime": "10:30",
      "endTime": "11:10",
      "subjectId": "0c3671b7-d7db-4957-81b0-54f400bbdd03",
      "teacherId": "7044b536-bb05-4102-aa7b-b30bf78971b4",
      "roomId": "844a14f7-bb05-409f-b41d-6ca8f001a5a5"
    },
    "2e8dc8c5-fb89-440b-a12e-746ed330dab0": {
      "id": "2e8dc8c5-fb89-440b-a12e-746ed330dab0",
      "dayOfWeek": "tuesday",
      "periodNumber": 5,
      "startTime": "11:10",
      "endTime": "11:50",
      "subjectId": "629e7eea-a98c-49f0-99d0-3b63a40cb381",
      "teacherId": "024f6039-8a61-4f5b-b319-a1360861e52c",
      "roomId": "0746d04d-c71a-40b2-a2c6-516033141ef2"
    },
    "108c39f4-bdc4-4f3c-9b58-df6812b7b7ba": {
      "id": "108c39f4-bdc4-4f3c-9b58-df6812b7b7ba",
      "dayOfWeek": "tuesday",
      "periodNumber": 6,
      "startTime": "11:50",
      "endTime": "12:30",
      "subjectId": "8e23a138-c7f3-4131-afc9-5879168d611e",
      "teacherId": "ce34785e-e3b1-4fa2-9cc1-2c0e0a499df8",
      "roomId": "599cc557-82bc-45e1-8b2c-0dd6a5fec534"
    },
    "997023a2-e6b7-49a9-8dfa-c1a449e69754": {
      "id": "997023a2-e6b7-49a9-8dfa-c1a449e69754",
      "dayOfWeek": "tuesday",
      "periodNumber": 7,
      "startTime": "13:00",
      "endTime": "13:40",
      "subjectId": "7502b16e-0727-4ce9-a0e0-88e965036b95",
      "teacherId": "f5dd3df4-fc69-4d74-9cc3-30e5b0de2d78",
      "roomId": "0f660f31-302d-4089-8912-5591c2df1a01"
    },
    "d44f5522-7cbe-4754-8b88-c6dffc143212": {
      "id": "d44f5522-7cbe-4754-8b88-c6dffc143212",
      "dayOfWeek": "tuesday",
      "periodNumber": 8,
      "startTime": "13:40",
      "endTime": "14:20",
      "subjectId": "f579478b-286b-4626-905e-6581dc38a08a",
      "teacherId": "8a07959d-0116-4ca6-ad87-6c1863fee553",
      "roomId": "9392db37-2254-4593-94a0-8dd0616db076"
    },
    "c396cf01-127a-47e8-9486-617ed2767276": {
      "id": "c396cf01-127a-47e8-9486-617ed2767276",
      "dayOfWeek": "wednesday",
      "periodNumber": 1,
      "startTime": "08:30",
      "endTime": "09:10",
      "subjectId": "f579478b-286b-4626-905e-6581dc38a08a",
      "teacherId": "8a07959d-0116-4ca6-ad87-6c1863fee553",
      "roomId": "599cc557-82bc-45e1-8b2c-0dd6a5fec534"
    },
    "4d1dab8b-dc43-442d-8686-fa7b21001c91": {
      "id": "4d1dab8b-dc43-442d-8686-fa7b21001c91",
      "dayOfWeek": "wednesday",
      "periodNumber": 2,
      "startTime": "09:10",
      "endTime": "09:40",
      "subjectId": "418c73f4-b8d0-4ff4-aae9-24a307e6459a",
      "teacherId": "d702d41e-d267-4be5-abc2-5a8b85c179c3",
      "roomId": "0f660f31-302d-4089-8912-5591c2df1a01"
    },
    "fc8f83f2-0bd4-4f87-96ac-1550f914b7cd": {
      "id": "fc8f83f2-0bd4-4f87-96ac-1550f914b7cd",
      "dayOfWeek": "wednesday",
      "periodNumber": 3,
      "startTime": "09:50",
      "endTime": "10:30",
      "subjectId": "242083d0-0f3a-4f09-9f53-b9cd878aba89",
      "teacherId": "e6f84e43-f52b-483a-9a3a-b620040e0db8",
      "roomId": "9392db37-2254-4593-94a0-8dd0616db076"
    },
    "3ba76da5-26ab-4fc5-9b7a-d08c4b48c833": {
      "id": "3ba76da5-26ab-4fc5-9b7a-d08c4b48c833",
      "dayOfWeek": "wednesday",
      "periodNumber": 4,
      "startTime": "10:30",
      "endTime": "11:10",
      "subjectId": "0c3671b7-d7db-4957-81b0-54f400bbdd03",
      "teacherId": "7044b536-bb05-4102-aa7b-b30bf78971b4",
      "roomId": "844a14f7-bb05-409f-b41d-6ca8f001a5a5"
    },
    "90f53f99-052d-4276-a3c9-6780c8193aa2": {
      "id": "90f53f99-052d-4276-a3c9-6780c8193aa2",
      "dayOfWeek": "wednesday",
      "periodNumber": 5,
      "startTime": "11:10",
      "endTime": "11:50",
      "subjectId": "629e7eea-a98c-49f0-99d0-3b63a40cb381",
      "teacherId": "024f6039-8a61-4f5b-b319-a1360861e52c",
      "roomId": "0746d04d-c71a-40b2-a2c6-516033141ef2"
    },
    "5a46c364-5af5-44ae-b3f9-e4553eacf7bb": {
      "id": "5a46c364-5af5-44ae-b3f9-e4553eacf7bb",
      "dayOfWeek": "wednesday",
      "periodNumber": 6,
      "startTime": "11:50",
      "endTime": "12:30",
      "subjectId": "8e23a138-c7f3-4131-afc9-5879168d611e",
      "teacherId": "ce34785e-e3b1-4fa2-9cc1-2c0e0a499df8",
      "roomId": "599cc557-82bc-45e1-8b2c-0dd6a5fec534"
    },
    "3ae17d58-73ca-483f-a27d-06f22db798f9": {
      "id": "3ae17d58-73ca-483f-a27d-06f22db798f9",
      "dayOfWeek": "wednesday",
      "periodNumber": 7,
      "startTime": "13:00",
      "endTime": "13:40",
      "subjectId": "7502b16e-0727-4ce9-a0e0-88e965036b95",
      "teacherId": "f5dd3df4-fc69-4d74-9cc3-30e5b0de2d78",
      "roomId": "0f660f31-302d-4089-8912-5591c2df1a01"
    },
    "7ebaf4c5-c526-491d-8275-e0f344ba06b4": {
      "id": "7ebaf4c5-c526-491d-8275-e0f344ba06b4",
      "dayOfWeek": "wednesday",
      "periodNumber": 8,
      "startTime": "13:40",
      "endTime": "14:20",
      "subjectId": "f579478b-286b-4626-905e-6581dc38a08a",
      "teacherId": "8a07959d-0116-4ca6-ad87-6c1863fee553",
      "roomId": "9392db37-2254-4593-94a0-8dd0616db076"
    },
    "4b2cbbed-80f7-4f23-87be-41cf79817224": {
      "id": "4b2cbbed-80f7-4f23-87be-41cf79817224",
      "dayOfWeek": "thursday",
      "periodNumber": 1,
      "startTime": "08:30",
      "endTime": "09:10",
      "subjectId": "f579478b-286b-4626-905e-6581dc38a08a",
      "teacherId": "8a07959d-0116-4ca6-ad87-6c1863fee553",
      "roomId": "599cc557-82bc-45e1-8b2c-0dd6a5fec534"
    },
    "4344e2fc-4610-463f-8c35-39737ebfe78b": {
      "id": "4344e2fc-4610-463f-8c35-39737ebfe78b",
      "dayOfWeek": "thursday",
      "periodNumber": 2,
      "startTime": "09:10",
      "endTime": "09:40",
      "subjectId": "418c73f4-b8d0-4ff4-aae9-24a307e6459a",
      "teacherId": "d702d41e-d267-4be5-abc2-5a8b85c179c3",
      "roomId": "0f660f31-302d-4089-8912-5591c2df1a01"
    },
    "6ad86e31-3d8f-48db-84a8-39e9859c4cfc": {
      "id": "6ad86e31-3d8f-48db-84a8-39e9859c4cfc",
      "dayOfWeek": "thursday",
      "periodNumber": 3,
      "startTime": "09:50",
      "endTime": "10:30",
      "subjectId": "242083d0-0f3a-4f09-9f53-b9cd878aba89",
      "teacherId": "e6f84e43-f52b-483a-9a3a-b620040e0db8",
      "roomId": "9392db37-2254-4593-94a0-8dd0616db076"
    },
    "ab70e1a6-93a3-494d-be12-4c2733843ab8": {
      "id": "ab70e1a6-93a3-494d-be12-4c2733843ab8",
      "dayOfWeek": "thursday",
      "periodNumber": 4,
      "startTime": "10:30",
      "endTime": "11:10",
      "subjectId": "0c3671b7-d7db-4957-81b0-54f400bbdd03",
      "teacherId": "7044b536-bb05-4102-aa7b-b30bf78971b4",
      "roomId": "844a14f7-bb05-409f-b41d-6ca8f001a5a5"
    },
    "e10c6913-b5f6-4017-8d21-f4c5b9b50bb7": {
      "id": "e10c6913-b5f6-4017-8d21-f4c5b9b50bb7",
      "dayOfWeek": "thursday",
      "periodNumber": 5,
      "startTime": "11:10",
      "endTime": "11:50",
      "subjectId": "629e7eea-a98c-49f0-99d0-3b63a40cb381",
      "teacherId": "024f6039-8a61-4f5b-b319-a1360861e52c",
      "roomId": "0746d04d-c71a-40b2-a2c6-516033141ef2"
    },
    "fad8c29d-d235-4536-925c-a6f8b13eb424": {
      "id": "fad8c29d-d235-4536-925c-a6f8b13eb424",
      "dayOfWeek": "thursday",
      "periodNumber": 6,
      "startTime": "11:50",
      "endTime": "12:30",
      "subjectId": "8e23a138-c7f3-4131-afc9-5879168d611e",
      "teacherId": "ce34785e-e3b1-4fa2-9cc1-2c0e0a499df8",
      "roomId": "599cc557-82bc-45e1-8b2c-0dd6a5fec534"
    },
    "7eeecf2a-242c-4d14-a060-6ba9645f64b2": {
      "id": "7eeecf2a-242c-4d14-a060-6ba9645f64b2",
      "dayOfWeek": "thursday",
      "periodNumber": 7,
      "startTime": "13:00",
      "endTime": "13:40",
      "subjectId": "7502b16e-0727-4ce9-a0e0-88e965036b95",
      "teacherId": "f5dd3df4-fc69-4d74-9cc3-30e5b0de2d78",
      "roomId": "0f660f31-302d-4089-8912-5591c2df1a01"
    },
    "cf04ed85-db68-4aac-b6f1-9dbb983b4c7a": {
      "id": "cf04ed85-db68-4aac-b6f1-9dbb983b4c7a",
      "dayOfWeek": "thursday",
      "periodNumber": 8,
      "startTime": "13:40",
      "endTime": "14:20",
      "subjectId": "f579478b-286b-4626-905e-6581dc38a08a",
      "teacherId": "8a07959d-0116-4ca6-ad87-6c1863fee553",
      "roomId": "9392db37-2254-4593-94a0-8dd0616db076"
    },
    "cbd6187e-2d06-48f7-88a2-49e78aeb3759": {
      "id": "cbd6187e-2d06-48f7-88a2-49e78aeb3759",
      "dayOfWeek": "friday",
      "periodNumber": 1,
      "startTime": "08:30",
      "endTime": "09:10",
      "subjectId": "f579478b-286b-4626-905e-6581dc38a08a",
      "teacherId": "8a07959d-0116-4ca6-ad87-6c1863fee553",
      "roomId": "599cc557-82bc-45e1-8b2c-0dd6a5fec534"
    },
    "f3bae654-dda7-45de-97de-9cdec2fd7001": {
      "id": "f3bae654-dda7-45de-97de-9cdec2fd7001",
      "dayOfWeek": "friday",
      "periodNumber": 2,
      "startTime": "09:10",
      "endTime": "09:40",
      "subjectId": "418c73f4-b8d0-4ff4-aae9-24a307e6459a",
      "teacherId": "d702d41e-d267-4be5-abc2-5a8b85c179c3",
      "roomId": "0f660f31-302d-4089-8912-5591c2df1a01"
    },
    "6cb9e110-62bd-4d2c-9191-54b3e7195d0d": {
      "id": "6cb9e110-62bd-4d2c-9191-54b3e7195d0d",
      "dayOfWeek": "friday",
      "periodNumber": 3,
      "startTime": "09:50",
      "endTime": "10:30",
      "subjectId": "242083d0-0f3a-4f09-9f53-b9cd878aba89",
      "teacherId": "e6f84e43-f52b-483a-9a3a-b620040e0db8",
      "roomId": "9392db37-2254-4593-94a0-8dd0616db076"
    },
    "88735c58-8707-4993-bde6-6308860334ab": {
      "id": "88735c58-8707-4993-bde6-6308860334ab",
      "dayOfWeek": "friday",
      "periodNumber": 4,
      "startTime": "10:30",
      "endTime": "11:10",
      "subjectId": "0c3671b7-d7db-4957-81b0-54f400bbdd03",
      "teacherId": "7044b536-bb05-4102-aa7b-b30bf78971b4",
      "roomId": "844a14f7-bb05-409f-b41d-6ca8f001a5a5"
    },
    "6907678c-bbfc-4c3f-9c57-97055fc7f72f": {
      "id": "6907678c-bbfc-4c3f-9c57-97055fc7f72f",
      "dayOfWeek": "friday",
      "periodNumber": 5,
      "startTime": "11:10",
      "endTime": "11:50",
      "subjectId": "629e7eea-a98c-49f0-99d0-3b63a40cb381",
      "teacherId": "024f6039-8a61-4f5b-b319-a1360861e52c",
      "roomId": "0746d04d-c71a-40b2-a2c6-516033141ef2"
    },
    "d2fd44bf-2f71-4868-bb10-99cc18b46d08": {
      "id": "d2fd44bf-2f71-4868-bb10-99cc18b46d08",
      "dayOfWeek": "friday",
      "periodNumber": 6,
      "startTime": "11:50",
      "endTime": "12:30",
      "subjectId": "8e23a138-c7f3-4131-afc9-5879168d611e",
      "teacherId": "ce34785e-e3b1-4fa2-9cc1-2c0e0a499df8",
      "roomId": "599cc557-82bc-45e1-8b2c-0dd6a5fec534"
    },
    "7e311c23-e4e2-4f3c-9daa-dbf9fc11442b": {
      "id": "7e311c23-e4e2-4f3c-9daa-dbf9fc11442b",
      "dayOfWeek": "friday",
      "periodNumber": 7,
      "startTime": "13:00",
      "endTime": "13:40",
      "subjectId": "7502b16e-0727-4ce9-a0e0-88e965036b95",
      "teacherId": "f5dd3df4-fc69-4d74-9cc3-30e5b0de2d78",
      "roomId": "0f660f31-302d-4089-8912-5591c2df1a01"
    },
    "4d62c721-6acc-4059-b1bd-96eedd1a4ee5": {
      "id": "4d62c721-6acc-4059-b1bd-96eedd1a4ee5",
      "dayOfWeek": "friday",
      "periodNumber": 8,
      "startTime": "13:40",
      "endTime": "14:20",
      "subjectId": "f579478b-286b-4626-905e-6581dc38a08a",
      "teacherId": "8a07959d-0116-4ca6-ad87-6c1863fee553",
      "roomId": "9392db37-2254-4593-94a0-8dd0616db076"
    }
  },
  "scheduleOverrides": [
    {
      "id": "2ca32485-5090-4cfb-8e0e-dd4dc2b7b26f",
      "date": "2025-05-08",
      "type": "holiday",
      "name": "Founder's Day",
      "description": "School closed for annual Founder's Day celebration",
      "affectedPeriods": "all"
    },
    {
      "id": "526c9d0d-ad83-4ba3-af69-0c0791c9a5b8",
      "date": "2025-05-09",
      "type": "exam",
      "name": "Math Mid-Term",
      "description": "Mid-term examination for Mathematics",
      "affectedPeriods": [
        1,
        2
      ],
      "examDetails": {
        "subjectId": "7502b16e-0727-4ce9-a0e0-88e965036b95",
        "duration": 90,
        "totalMarks": 50,
        "instructions": "No calculators allowed",
        "venue": "Main Hall"
      }
    }
  ],
}

type TimeTableContextType = {
    role: RefObject<"teacher" | "student" | "admin">
    timetableLayout:SchoolSchedule;
    scheduleData:ScheduleData;
    setScheduleData:Dispatch<SetStateAction<ScheduleData>>;
    selectedCalendars:string[];
    setSelectedCalendars:Dispatch<SetStateAction<string[]>>
    displayDays:number;
    setDisplayDays:Dispatch<SetStateAction<number>>;
    selectedDate:Date;
    setSelectedDate:Dispatch<SetStateAction<Date>>;
    showNext:()=>void;
    showPrevious:()=>void;
    panels:{leftSide:boolean,rightSide:boolean};
    setPanels: Dispatch<SetStateAction<{leftSide:boolean,rightSide:boolean}>>;
    openCalendarPopup:boolean;
    setOpenCalendarPopup: Dispatch<SetStateAction<boolean>>;
    selectedClass:SchedulePeriod | undefined;
    setSelectedClass: Dispatch<SetStateAction<SchedulePeriod | undefined>>;
    setTimeTableContainerRefs:(el: HTMLDivElement | null, index: number) => void;
    handleSelectClass:(details:SchedulePeriod)=>void;
    selectedCalendarsCount:number;
    isModalOpen:'add_people_calendar' | 'add_class_calendar' | 'classData' | 'previous_class_data' | false;
    setIsModalOpen:Dispatch<SetStateAction<'add_people_calendar' | 'add_class_calendar' | 'classData' | 'previous_class_data' | false>>;
}

const timeTableContext = createContext<TimeTableContextType | undefined>(undefined)

export function TimeTableProvider({children}:{children:React.ReactNode}) {
    const role = useRef<'teacher' | 'student' | 'admin'>('teacher');
    const [isModalOpen,setIsModalOpen] = useState<'add_people_calendar' | 'add_class_calendar' | 'classData' | 'previous_class_data' | false>(false);
    const [timetableLayout,setTimetableLayout] = useState<SchoolSchedule>(data);
    const [scheduleData,setScheduleData] = useState(teacherConfigData);
    const [displayDays, setDisplayDays] = useState<number>(7);
    const [selectedCalendars,setSelectedCalendars] = useState<string[]>(['Calendar']);
    const [selectedCalendarsCount,setSelectedCalendarsCount] = useState<number>(1)
    const [selectedDate,setSelectedDate] = useState<Date>(new Date());
    const [openCalendarPopup,setOpenCalendarPopup] = useState(false);
    const [selectedClass, setSelectedClass] = useState<SchedulePeriod | undefined>(undefined);
    const [panels,setPanels] = useState<{leftSide:boolean,rightSide:boolean}>({leftSide:true,rightSide:false});
    const timeTableContainerRefs = useRef<HTMLDivElement[]>([]);


    const setTimeTableContainerRefs = (el: HTMLDivElement | null, index: number) => {
      if (el) timeTableContainerRefs.current[index] = el;
    };
  
    const handleSelectClass = (details:SchedulePeriod) => {
      setSelectedClass(details);
      console.log('selectedClass',details)
      setPanels((prev:any) => ({...prev,rightSide: true}))
    };

    useEffect(() => {
      let isSyncing = false;
      setSelectedCalendarsCount(selectedCalendars.length)
      const handleScroll = (sourceIndex: number) => (e: Event) => {
        if (isSyncing) return;
        isSyncing = true;
  
        const scrollTop = (e.target as HTMLElement).scrollTop;
  
        timeTableContainerRefs.current.forEach((container, idx) => {
          if (idx !== sourceIndex && container) {
            container.scrollTop = scrollTop;
          }
        });
        isSyncing = false;
      };
  
      const cleanups: (() => void)[] = [];
      timeTableContainerRefs.current.forEach((container, index) => {
        if (container) {
          const listener = handleScroll(index);
          container.addEventListener('scroll', listener);
          cleanups.push(() => container.removeEventListener('scroll', listener));
        }
      });
      return () => {
        cleanups.forEach(cleanup => cleanup());
      };
    }, [selectedCalendars]);

    function handleDaysRangeShift(forward:boolean) {
        const date = forward ? addDays(selectedDate,displayDays) : subDays(selectedDate,displayDays)
        setSelectedDate(date)
        const startDate = startOfWeek(date, { weekStartsOn: 1 });
        const endDate = addDays(startDate, 6);
        setScheduleData({ ...scheduleData, weekStartDate:startDate.toISOString(), weekEndDate:endDate.toISOString() });    
    }

    function showNext() {
      if(selectedClass){
        setSelectedClass(undefined)
      }
        handleDaysRangeShift(true)
    }
    function showPrevious() {
      if(selectedClass){
        setSelectedClass(undefined)
      }
      handleDaysRangeShift(false)
    }

    return (
        <timeTableContext.Provider value={{role, timetableLayout,scheduleData,setScheduleData,selectedCalendars,setSelectedCalendars,displayDays,setDisplayDays,selectedDate, setSelectedDate, showNext, showPrevious, panels, setPanels, openCalendarPopup, setOpenCalendarPopup, selectedClass, setSelectedClass, setTimeTableContainerRefs, handleSelectClass, selectedCalendarsCount, isModalOpen, setIsModalOpen}}>
            {children}
        </timeTableContext.Provider>
    )
}


export function useTimeTableContext() {
  const context = useContext(timeTableContext)
  if (!context) {
      throw new Error('useTimeTable must be used within TimeTableProvider');
  }
  return context;
}


