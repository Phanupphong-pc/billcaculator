"use client";
import { useState } from "react";

const LeftSection = ({ bill, setBill, tip, setTip, onCalculate }) => {

  const selectFive = () => setTip(5);

  return (
    <div className="w-1/2 h-full">

      <div className="text-2xl font-bold pl-5 pb-2 pt-3 text-gray-500">
        Bill Amount
      </div>

      <input
        type=""
        value={bill}
        onChange={(e)=>setBill(e.target.value)}
        className="h-14 rounded-xl border px-8 text-3xl ml-5 bg-gray-100 text-right"
      />

      <div className="text-2xl font-bold pl-5 pt-45 text-gray-500">
        Tip Percentage
      </div>

      <div className="grid grid-cols-3 gap-4 mr-6 ml-5 mt-5">

        <button
          onClick={selectFive}
          className={`py-5 px-7 rounded-xl border text-3xl
          ${tip===5? "bg-blue-500 text-white": "bg-gray-100"}`}
        >5%</button>
        <button className="py-5 px-7 rounded-xl border text-3xl bg-gray-100 text-gray-500">10%</button>
        <button className="py-5 px-7 rounded-xl border text-3xl bg-gray-100 text-gray-500">15%</button>
        <button className="py-5 px-7 rounded-xl border text-3xl bg-gray-100 text-gray-500">20%</button>
        <button className="py-5 px-7 rounded-xl border text-3xl bg-gray-100 text-gray-500">25%</button>
        <button className="py-5 px-7 rounded-xl border text-3xl bg-gray-100 text-gray-500">30%</button>
      </div>

      <button onClick={onCalculate} className="border-2 px-41 py-5 text-2xl ml-5 mt-9.5 rounded-xl text-blue-700 font-bold bg-blue-100">Calculator</button>
    </div>
  );
};

const RightSection = ({ tipPer, totalPer, onReset }) => {
  return (
    <div className="w-1/2 h-full bg-blue-500 rounded-3xl shadow-2xl">

      <div className="w-105 h-22 bg-white rounded-2xl shadow-2xl ml-8 mt-20 flex items-center justify-between px-5">
        <span className="text-xl font-bold">Tip / Person</span>
        <span className="text-3xl font-bold">${tipPer}</span>
      </div>

      <div className="w-105 h-22 bg-white rounded-2xl shadow-2xl ml-8 mt-10 flex items-center justify-between px-5">
        <span className="text-xl font-bold">Total / Person</span>
        <span className="text-3xl font-bold">${totalPer}</span>
      </div>

      <button onClick={onReset} className="px-47 py-5 text-2xl ml-5 mt-64 rounded-xl text-blue-700 font-bold bg-white shadow-2xl">Reset</button>
    </div>
  );
};


const Calculator = () => {
  const [bill, setBill] = useState("");
  const [tip, setTip] = useState(0);
  const [tipPer, setTipPer] = useState(0);
  const [totalPer, setTotalPer] = useState(0);

  const calculate = () => {
    const b = Number(bill);
    if (!b || !tip) return;

    const tipAmount = (b * tip) / 100;
    setTipPer(tipAmount.toFixed(2));
    setTotalPer((b + tipAmount).toFixed(2));
  };

  const reset = () => {
    setBill("");
    setTip(0);
    setTipPer(0);
    setTotalPer(0);
  };

  return (
    <div className="bg-blue-50">
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-[1000px] h-[700px] p-5 mx-auto rounded-3xl shadow-2xl flex bg-white">

          <LeftSection
            bill={bill}
            setBill={setBill}
            tip={tip}
            setTip={setTip}
            onCalculate={calculate}
          />

          <RightSection
            tipPer={tipPer}
            totalPer={totalPer}
            onReset={reset}
          />

        </div>
      </div>
    </div>
  );
};

export default Calculator;