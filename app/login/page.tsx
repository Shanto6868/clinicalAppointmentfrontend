"use client";
import { useRef, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BackButton from "../components/BackButton";
import { loginUser } from "../axios/authService";
import { useRouter } from "next/navigation";

export default function Login() {
  const formRef = useRef<HTMLFormElement>(null);
  const errorBoxRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // src/axios/authService.ts
  const redirectBasedOnRole = (role: string) => {
    switch (role) {
      case "patient":
        router.push("/patient-dashboard");
        break;
      case "doctor":
        window.location.href = "/doctor-dashboard";
        break;
      case "admin":
        window.location.href = "/admin-dashboard";
        break;
      default:
        window.location.href = "/";
    }
  };
  useEffect(() => {
    const form = formRef.current;
    const errorBox = errorBoxRef.current;

    const validateForm = (event: Event) => {
      event.preventDefault();

      if (!form || !errorBox) return;

      // Clear previous errors
      errorBox.classList.add("hidden");
      errorBox.innerText = "";

      // Get form elements
      const emailInput = form.querySelector<HTMLInputElement>("#email");
      const passwordInput = form.querySelector<HTMLInputElement>("#password");
      const roleInput = form.querySelector<HTMLSelectElement>("#role");

      // Get values
      const email = emailInput?.value.trim() || "";
      const password = passwordInput?.value || "";
      const role = roleInput?.value || "";

      // Validation checks
      if (!email) {
        showError("Email is required.", emailInput);
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showError("Please enter a valid email address.", emailInput);
        return;
      }

      if (!password) {
        showError("Password is required.", passwordInput);
        return;
      }

      if (password.length < 6) {
        showError("Password must be at least 6 characters.", passwordInput);
        return;
      }

      if (!role) {
        showError("Please select a role.", roleInput);
        return;
      }

      // If all validations pass, submit the form
      const loginData = {
        email,
        password,
        role: role as "patient" | "doctor" | "admin",
      };

      submitForm(loginData);
    };

    const showError = (message: string, inputElement?: HTMLElement | null) => {
      if (!errorBox) return;

      errorBox.classList.remove("hidden");
      errorBox.innerText = message;

      // Focus on the problematic input
      if (inputElement) {
        inputElement.focus();
      }
    };

    const submitForm = (loginData: any) => {
      loginUser(loginData)
        .then((response) => {
          if (response.access_token) {
            alert("Login successful!");
            localStorage.setItem("authToken", response.access_token);

           
              redirectBasedOnRole(loginData.role);
          
          } else {
            showError(response.message || "Login failed. Please try again.");
          }
        })
        .catch((error) => {
          showError(error.message || "Login failed. Please try again.");
        });
    };

    form?.addEventListener("submit", validateForm);
    return () => {
      form?.removeEventListener("submit", validateForm);
    };
  }, []);

  return (
    <>
      <Header />

      <main className="min-h-screen flex items-center justify-center bg-base-200 p-6">
        <div className="bg-red-100 shadow-xl rounded-2xl flex w-full max-w-4xl overflow-hidden">
          {/* Left Section */}
          <div className="hidden md:flex w-1/2 bg-blue-50 p-8 flex-col justify-center items-center text-center">
            <img src="login.jpg" alt="Login" className="w-80 mb-6" />
            <h2 className="text-2xl font-bold text-primary mb-2">DocBridge</h2>
            <ul className="text-gray-600 text-sm space-y-2">
              <li>✔ Easy appointment booking</li>
              <li>✔ Secure patient data</li>
            </ul>
          </div>

          <div className="w-full md:w-1/2 p-8 relative">
            {/* BackButton wrapped in div */}
            <div className="">
              <BackButton />
            </div>

            <h2 className="text-3xl font-bold text-gray-800 mb-6">Login</h2>

            {/* Error Box with ref */}
            <div
              ref={errorBoxRef}
              id="errorBox"
              className="hidden mb-4 p-3 bg-error text-error-content rounded-lg"
            ></div>

            <form ref={formRef} className="space-y-4">
              <div> 
                 <input
                  type="text"
                  id="email"
                  name="email"
                  placeholder="Email"
                  className="input input-bordered w-full"
                />
              </div>
              <div>
                <input
                  type="text"
                  id="password"
                  name="password"
                  placeholder="Password"
                  className="input input-bordered w-full"
                />
              </div>
              <div>
                <select
                  id="role"
                  name="role"
                  className="select select-bordered w-full"
                >
                  <option value="">Select Role</option>
                  <option value="patient">Patient</option>
                  <option value="doctor">Doctor</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <button type="submit" className="btn btn-primary w-full">
                Login
              </button>
            </form>

            <p className="text-sm text-gray-500 mt-4 text-center">
              Don't have an account?{" "}
              <a
                href="/register"
                className="text-primary font-semibold hover:underline"
              >
                Register
              </a>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
