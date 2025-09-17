import { useRef, useEffect } from "react";
import registerPatient from "../../axios/patientService";

const PatientRegistration = () => {
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const form = formRef.current;

    const validateForm = (event: Event) => {
      event.preventDefault();

      if (!form) return;

      const fullName = (
        form.querySelector<HTMLInputElement>('[name="fullName"]')?.value || ""
      ).trim();
      const email =
        form.querySelector<HTMLInputElement>('[name="email"]')?.value || "";
      const password =
        form.querySelector<HTMLInputElement>('[name="password"]')?.value || "";
      const confirmPassword =
        form.querySelector<HTMLInputElement>('[name="confirmPassword"]')
          ?.value || "";
      const gender =
        form.querySelector<HTMLSelectElement>('[name="gender"]')?.value || "";
      const age =
        form.querySelector<HTMLInputElement>('[name="age"]')?.value || "";

      const errorBox = form.querySelector("#errorBox") as HTMLElement;
      errorBox.innerText = "";

      if (!fullName || fullName.length < 2) {
        errorBox.innerText = "Name must be at least 2 characters.";
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        errorBox.innerText = "Please enter a valid email address.";
        return;
      }

      if (!password || password.length < 6) {
        errorBox.innerText = "Password must be at least 6 characters.";
        return;
      }

      if (password !== confirmPassword) {
        errorBox.innerText = "Passwords do not match.";
        return;
      }

      if (!gender) {
        errorBox.innerText = "Please select a gender.";
        return;
      }

      if (age && (isNaN(Number(age)) || Number(age) < 0 || Number(age) > 150)) {
        errorBox.innerText = "Please enter a valid age (0-150).";
        return;
      }

      // ✅ If validation passes → submit data
      const formData = new FormData(form);
      const patientData = Object.fromEntries(formData.entries());

      registerPatient(patientData)
        .then(() => {
          alert("Patient registered successfully!");
          form.reset();
        })
        .catch(() => {
          errorBox.innerText = "Registration failed. Try again.";
        });
    };

    form?.addEventListener("submit", validateForm);

    return () => {
      form?.removeEventListener("submit", validateForm);
    };
  }, []);

  return (
    <div className="flex justify-center items-center ">
      <div className="flex flex-col bg-white gap-4">
        <h2 className="text-3xl font-bold  text-gray-800 text-center">
          Patient Registration
        </h2>

        <form ref={formRef} className="space-y-8 ">
          {/* Error Box */}
          <div
            id="errorBox"
            className="mb-4 p-4 bg-red-100  text-red-700 rounded"
          ></div>

          {/* Account Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-4 border-b pb-2">
              Account Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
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
              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Password *
                </label>
                <input
                  type="password"
                  name="password"
                  className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter password"
                />
              </div>
              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Confirm Password *
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="Confirm password"
                />
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-4 border-b pb-2">
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Gender */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Gender *
                </label>
                <select
                  name="gender"
                  className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              {/* Age */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Age (Optional)
                </label>
                <input
                  type="text"
                  name="age"
                  className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="Age"
                />
              </div>
              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Status
                </label>
                <select
                  name="status"
                  className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>

          {/* Optional Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-4 border-b pb-2">
              Optional Information
            </h3>
            <div className="space-y-4">
              {/* Address */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Address
                </label>
                <textarea
                  name="address"
                  rows={3}
                  className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter address"
                />
              </div>
              {/* Photo */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Photo
                </label>
                <input
                  type="file"
                  name="photo"
                  accept="image/*"
                  className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Register Patient
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PatientRegistration;
