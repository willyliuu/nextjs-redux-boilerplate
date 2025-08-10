'use client';

import { useAppDispatch, useAppSelector } from '../hooks';
import { increment, decrement } from '../store/slices/counterSlice';

export default function HomePage() {
  // const count = useAppSelector((state) => state.counter.value);
  // const dispatch = useAppDispatch();

  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="p-8 bg-white shadow-md rounded-lg text-center space-y-6 w-xl">
        <h1 className="text-3xl font-bold text-gray-800">Youtube Transcript</h1>
        <input
          type="text"
          placeholder="Paste your YouTube video URL"
          className="border border-gray-300 p-2 rounded w-full text-black"
        />
        <button className="px-6 py-2 bg-blue-500 text-white font-semibold rounded hover:bg-blue-600 transition cursor-pointer">
          Submit
        </button>
      </div>
    </main>
  );
}
