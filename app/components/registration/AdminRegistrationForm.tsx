'use client';

import { useRef, useEffect } from "react";
import registerAdmin from "../../axios/adminService";

const AdminRegistrationForm = () => {
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const form = formRef.current;

    const validateForm = (event: Event) => {
      event.preventDefault();
      if (!form) return;

      const name = (
        form.querySelector<HTMLInputElement>('[name="name"]')?.value || ""
      ).trim();
      const email = (
        form.querySelector<HTMLInputElement>('[name="email"]')?.value || ""
      ).trim();
      const phone = (
        form.querySelector<HTMLInputElement>('[name="phone"]')?.value || ""
      ).trim();
      const password =
        form.querySelector<HTMLInputElement>('[name="password"]')?.value || "";
      const gender =
        form.querySelector<HTMLSelectElement>('[name="gender"]')?.value || "";

      const errorBox = form.querySelector("#errorBox") as HTMLElement;
      errorBox.innerText = "";
      errorBox.classList.add("hidden");

      // === VANILLA JS VALIDATION ===

      // Name
      if (!name || name.length < 2) {
        errorBox.innerText = "Name must be at least 2 characters.";
        errorBox.classList.remove("hidden");
        return;
      }

      // Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email)) {
        errorBox.innerText = "Please enter a valid email address.";
        errorBox.classList.remove("hidden");
        return;
      }

      // Phone
      const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/;
      if (!phone || !phoneRegex.test(phone)) {
        errorBox.innerText = "Please enter a valid phone number.";
        errorBox.classList.remove("hidden");
        return;
      }

      // Password
      if (!password || password.length < 6) {
        errorBox.innerText = "Password must be at least 6 characters.";
        errorBox.classList.remove("hidden");
        return;
      }

      // Gender
      if (!gender) {
        errorBox.innerText = "Please select a gender.";
        errorBox.classList.remove("hidden");
        return;
      }

      // ✅ Passed all validation → prepare data
      const formData = new FormData(form);
      const adminData = {
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        phone: formData.get("phone") as string,
        password: formData.get("password") as string,
        gender: formData.get("gender") as string,
      };

      registerAdmin(adminData)
        .then(() => {
          alert("Admin registered successfully!");
          form.reset();
        })
        .catch((error) => {
          errorBox.innerText =
            "Registration failed. Please check your information and try again.";
          errorBox.classList.remove("hidden");
          console.error(error);
        });
    };

    form?.addEventListener("submit", validateForm);

    return () => {
      form?.removeEventListener("submit", validateForm);
    };
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 p-4">
      <div className="flex flex-col bg-white gap-4 w-full max-w-md p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 text-center">
          Admin Registration
        </h2>

        <form ref={formRef} className="space-y-4" noValidate>
          {/* Error Box */}
          <div
            id="errorBox"
            className="mb-4 p-4 bg-red-100 text-red-700 rounded hidden"
          ></div>

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
              placeholder="Enter full name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Email *
            </label>
            <input
              type="text"
              name="email"
              className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
              placeholder="Enter email"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Phone Number *
            </label>
            <input
              type="text"
              name="phone"
              className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
              placeholder="Enter phone number"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Password *
            </label>
            <input
              type="text"
              name="password"
              className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
              placeholder="Enter password (min. 6 characters)"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Gender *
            </label>
            <select
              name="gender"
              className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Register Admin
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminRegistrationForm;
