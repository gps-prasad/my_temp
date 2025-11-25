"use client";

import React from "react";

export function SimpleCenteredHeader() {
  return (
    <div className="p-4 border-b-2">
      <div className="flex justify-between items-center">
        <img 
          src="https://epistemo.in/wp-content/uploads/2021/12/200x200.png" 
          className="w-16 h-16 bg-gray-200 flex items-center justify-center self-start"
          alt="Epistemo Vikas Leadership School logo, abstract green and red circular shapes overlapping, representing the school brand"
        />
        <div className="text-center">
          <h1 className="text-2xl font-bold">Epistemo Vikas Leadership School</h1>
          <h2 className="text-xl mt-2">Periodic Test 3 [2024–25]</h2>
          <h3 className="text-lg mt-1 font-semibold">Subject: Social Science</h3>
        </div>
        <img 
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMDWtCzfbGJtDc6xG9tMexbUVDPMooMY428A&s" 
          className="w-16 h-16 bg-gray-200 flex items-center justify-center self-start"
          alt="Epistemo Vikas Leadership School logo, abstract green and red circular shapes overlapping, representing the school brand"
        />
      </div>

      <div className="mt-4 flex justify-around text-sm">
        <span>Date: 06/12/24</span>
        <span>Name: ____________</span>
        <span>Marks: 40</span>
      </div>
      <div className="mt-2 flex justify-around text-sm">
        <span>Grade: 9</span>
        <span>Section: A</span>
        <span>Duration: 1h 30m</span>
      </div>
    </div>
  );
}

export function TwoColumnHeader() {
  return (
    <div className="p-4 border-b-1">
      <div className="flex justify-between items-center">
        <img
          src="https://epistemo.in/wp-content/uploads/2021/12/200x200.png"
          className="w-16 h-16 bg-gray-200 flex items-center justify-center self-start"
          alt="Epistemo Vikas Leadership School logo featuring overlapping green and red circular shapes. Centered text reads: Epistemo Vikas Leadership School, Periodic Test 3 2024–25, Subject Social Science. The environment is a clean, academic header with a calm and formal tone."
        />
        <div className="text-center flex-1">
          <h1 className="text-2xl font-bold">Epistemo Vikas Leadership School</h1>
          <h2 className="text-lg">Periodic Test 3 [2024–25]</h2>
          <h3 className="text-md font-semibold mt-2">Subject: Social Science</h3>
        </div>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMDWtCzfbGJtDc6xG9tMexbUVDPMooMY428A&s"
          className="w-16 h-16 bg-gray-200 flex items-center justify-center self-start"
          alt="Epistemo Vikas Leadership School logo featuring overlapping green and red circular shapes. Centered text reads: Epistemo Vikas Leadership School, Periodic Test 3 2024–25, Subject Social Science. The environment is a clean, academic header with a calm and formal tone."
        />
      </div>

      <div className="flex justify-between text-sm mt-4">
        <div>
          <p>Date: 06/12/24</p>
          <p>Name: ___________</p>
        </div>
        <div className="text-right">
          <p>Grade: 9</p>
          <p>Section: A</p>
          <p>Duration: 1h 30m</p>
          <p>Marks: 40</p>
        </div>
      </div>
    </div>
  );
}

export function BoxedHeader() {
  return (
    <div className="border-2 p-6 rounded-md shadow-md">
      <div className="flex justify-between items-center">
        <img
          src="https://epistemo.in/wp-content/uploads/2021/12/200x200.png"
          className="w-16 h-16 bg-gray-200 flex items-center justify-center self-start"
          alt="Epistemo Vikas Leadership School logo with overlapping green and red circular shapes. Centered text reads: Epistemo Vikas Leadership School, Periodic Test 3 2024–25, Subject Social Science. The setting is a formal academic header with a calm and welcoming tone."
        />
        <div className="text-center">
          <h1 className="text-2xl font-bold">Epistemo Vikas Leadership School</h1>
          <h2 className="text-lg">Periodic Test 3 [2024–25]</h2>
          <h3 className="text-md font-semibold">Subject: Social Science</h3>
        </div>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMDWtCzfbGJtDc6xG9tMexbUVDPMooMY428A&s"
          className="w-16 h-16 bg-gray-200 flex items-center justify-center self-start"
          alt="Epistemo Vikas Leadership School logo with overlapping green and red circular shapes. Centered text reads: Epistemo Vikas Leadership School, Periodic Test 3 2024–25, Subject Social Science. The environment is a clean academic header with a formal and welcoming tone."
        />
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
        <div>
          <p>Date: 06/12/24</p>
          <p>Name: ____________</p>
        </div>
        <div className="text-right">
          <p>Marks: 40</p>
          <p>Duration: 1h 30m</p>
        </div>
      </div>

      <div className="flex justify-between text-sm mt-2">
        <span>Grade: 9</span>
        <span>Section: A</span>
      </div>
    </div>
  );
}

export function MinimalistLineHeader() {
  return (
    <div className="border-b p-4">
      <div className="flex justify-between items-center">
        <img
          src="https://epistemo.in/wp-content/uploads/2021/12/200x200.png"
          className="w-16 h-16 bg-gray-200 flex items-center justify-center self-start"
          alt="Epistemo Vikas Leadership School logo with overlapping green and red circular shapes. Centered text reads Epistemo Vikas Leadership School Periodic Test 3 2024–25 Subject Social Science. The environment is a formal academic header with a calm and welcoming tone."
        />
        <div className="text-center flex-1">
          <h1 className="text-xl font-bold">Epistemo Vikas Leadership School</h1>
          <h2 className="text-md mt-1">Periodic Test 3 [2024–25] | Subject: Social Science</h2>
        </div>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMDWtCzfbGJtDc6xG9tMexbUVDPMooMY428A&s"
          className="w-16 h-16 bg-gray-200 flex items-center justify-center self-start"
          alt="Epistemo Vikas Leadership School logo with overlapping green and red circular shapes. Centered text reads Epistemo Vikas Leadership School Periodic Test 3 2024–25 Subject Social Science. The environment is a formal academic header with a calm and welcoming tone."
        />
      </div>

      <hr className="my-4" />

      <div className="flex justify-around text-sm">
        <span>Date: 06/12/24</span>
        <span>Name: ____________</span>
        <span>Marks: 40</span>
      </div>
      <div className="flex justify-around text-sm mt-2">
        <span>Grade: 9</span>
        <span>Section: A</span>
        <span>Duration: 1h 30m</span>
      </div>
    </div>
  );
}

export function StylishBoldItalicHeader() {
  return (
    <div className="p-4">
      <div className="flex justify-between items-center">
        <img
          src="https://epistemo.in/wp-content/uploads/2021/12/200x200.png"
          className="w-16 h-16 bg-gray-200 flex items-center justify-center self-start"
          alt="Epistemo Vikas Leadership School logo with overlapping green and red circular shapes. Centered text reads: Epistemo Vikas Leadership School, double angle brackets PERIODIC TEST 3 2024–25 double angle brackets, double angle brackets Subject Social Science double angle brackets. The setting is a formal academic header with a bold and energetic tone."
        />
        <div className="text-center flex-1">
          <h1 className="text-2xl font-extrabold italic">Epistemo Vikas Leadership School</h1>
          <h2 className="mt-2 text-lg font-semibold">&gt;&gt; PERIODIC TEST 3 [2024–25] &lt;&lt;</h2>
          <h3 className="mt-1 text-md font-semibold">&gt;&gt; Subject: Social Science &lt;&lt;</h3>
        </div>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMDWtCzfbGJtDc6xG9tMexbUVDPMooMY428A&s"
          className="w-16 h-16 bg-gray-200 flex items-center justify-center self-start"
          alt="Epistemo Vikas Leadership School logo with overlapping green and red circular shapes. Centered text reads: Epistemo Vikas Leadership School, double angle brackets PERIODIC TEST 3 2024–25 double angle brackets, double angle brackets Subject Social Science double angle brackets. The setting is a formal academic header with a bold and energetic tone."
        />
      </div>

      <div className="mt-6 flex justify-around text-sm">
        <span>Date: 06/12/24</span>
        <span>Marks: 40</span>
      </div>

      <div className="mt-2 flex justify-around text-sm">
        <span>Name: ___________</span>
        <span>Grade: 9</span>
        <span>Section: A</span>
        <span>Duration: 1h 30m</span>
      </div>

      <hr className="mt-4" />
    </div>
  );
}