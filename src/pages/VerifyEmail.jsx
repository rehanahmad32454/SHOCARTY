import React, { useEffect, useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { RxCountdownTimer } from "react-icons/rx";
import OTPInput from "react-otp-input";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { sendOtp, signUp } from "../services/operations/authApi";
export const VerifyEmail = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { signupData, loading } = useSelector((state) => state.auth);
  const [otp, setOtp] = useState("");

  useEffect(() => {
    if (!signupData) {
      navigate("/signup");
    }
  }, [navigate]);

  function verifyAndSignup(e) {
    e.preventDefault();
    if (!signupData) {
      return;
    }
    const { firstName, lastName, email, password, role } = signupData;
    dispatch(signUp(firstName, lastName, email, password, role, otp, navigate));
  }

  return (
    <div className="w-full min-h-screen flex justify-center items-center">
      <div className="flex bg-white border border-gray-200 p-4 rounded-md flex-col gap-y-4 w-sm m-4">
        <h1 className="text-gray-500 text-2xl font-bold">Verify Email</h1>
        <p>A verification code has been sent to you. Enter the code below</p>
        <form onSubmit={verifyAndSignup} className="flex flex-col">
          <OTPInput
            value={otp}
            onChange={setOtp}
            numInputs={6}
            inputType="tel"
            shouldAutoFocus
            renderInput={(props) => (
              <input
                {...props}
                style={{
                  boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
                }}
                className="sm:w-12 w-11 text-black outline-none border-gray-200 border rounded-lg aspect-square text-center focus:border-2 focus:border-violet-600"
              ></input>
            )}
            containerStyle={{
              justifyContent: "space-between",
              gap: "0 6px",
            }}
          />
          <button className="mt-5 text-white font-semibold text-base w-full bg-violet-700 hover:bg-violet-800 hover:cursor-pointer rounded-md px-1 py-2">
            Verify Email
          </button>
        </form>
        <div className="flex justify-between items-center">
          <Link
            to="/signup"
            className="flex items-center gap-x-2 text-gray-700 hover:text-violet-700 transition-colors duration-200"
          >
            <FaArrowLeft />
            Back to signup
          </Link>
          <div
            onClick={() => {
              if (!signupData?.email) return;
              else dispatch(sendOtp(signupData?.email, navigate));
            }}
            className="flex items-center gap-x-2 text-violet-700 hover:text-violet-800 cursor-pointer"
          >
            <RxCountdownTimer />
            Resend it
          </div>
        </div>
      </div>
    </div>
  );
};
