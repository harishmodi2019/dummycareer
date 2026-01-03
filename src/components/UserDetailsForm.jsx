"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { useAITeacher } from "@/hooks/useAITeacher";

const UserDetailsForm = ({ onSuccess }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const session_id = useAITeacher((state) => state.session_id);

  const onSubmit = async (data) => {
    console.log("Form Data:", data);
    if (!session_id) {
      console.warn("No session_id found!");
      return;
    }

    try {
      const response = await fetch(`http://localhost:8000/submit-details/${session_id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to submit details");
      }

      const result = await response.json();
      console.log("Submit success:", result);
      onSuccess();
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-[450px] !w-full mx-auto mt-8 p-6 bg-white shadow-md rounded-xl space-y-4"
    >
      <h2 className="text-2xl font-bold text-center mb-4">Student Details</h2>

      <div>
        <label className="block mb-1 font-medium">Name</label>
        <input
          {...register("name", { required: "Name is required" })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
          placeholder="Enter full name"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
      </div>

      <div>
        <label className="block mb-1 font-medium">School Name</label>
        <input
          {...register("schoolName", { required: "School Name is required" })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
          placeholder="Enter school name"
        />
        {errors.schoolName && <p className="text-red-500 text-sm">{errors.schoolName.message}</p>}
      </div>

      <div>
        <label className="block mb-1 font-medium">Parent Name</label>
        <input
          {...register("parentName", { required: "Parent Name is required" })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
          placeholder="Enter parent's name"
        />
        {errors.parentName && <p className="text-red-500 text-sm">{errors.parentName.message}</p>}
      </div>

      <div>
        <label className="block mb-1 font-medium">Contact Number</label>
        <input
          {...register("contactNumber", {
            required: "Contact Number is required",
            pattern: {
              value: /^[0-9]{10}$/,
              message: "Enter a valid 10-digit number",
            },
          })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
          placeholder="Enter contact number"
        />
        {errors.contactNumber && (
          <p className="text-red-500 text-sm">{errors.contactNumber.message}</p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-medium">Class</label>
        <input
          {...register("class", { required: "Class is required" })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
          placeholder="Enter class (e.g. 6th, 10th)"
        />
        {errors.class && <p className="text-red-500 text-sm">{errors.class.message}</p>}
      </div>

      <div>
        <label className="block mb-1 font-medium">City</label>
        <input
          {...register("city", { required: "City is required" })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
          placeholder="Enter city"
        />
        {errors.city && <p className="text-red-500 text-sm">{errors.city.message}</p>}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
      >
        Submit
      </button>
    </form>
  );
};

export default UserDetailsForm;
