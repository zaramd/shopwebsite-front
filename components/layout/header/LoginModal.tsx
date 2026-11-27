import {
  useFrontQueryUpdate,
  useQueryUpdate,
} from "@/services/hooks/clientHooks";
import BoxModalLayout from "../modal/BoxModalLayout";
import { useState } from "react";
import { Field, Form, Formik } from "formik";
import {
  LoginCodeValidation,
  LoginValidation,
} from "@/app/products/[slug]/schema/ValidationSchema";
import SubmitBtn from "@/components/btn/SubmitBtn";
import Logo from "../Logo";
import Link from "next/link";
import OutlineMobileIcon from "@/components/icons/OutlineMobileIcon";
import OtpInput from "@/components/inputs/OtpInput";
import CountDown from "@/components/CountDown";
import {
  mobileCheckApi,
  mobileCodeCheckApi,
  resendCodeApi,
} from "@/services/api/auth/AuthApi";
import { showApiErrors } from "@/services/api/showApiErrors";
import { useRouter, useSearchParams } from "next/navigation";
interface PropsInterface {
  showLoginModal: boolean;
}
const LoginModal = ({ showLoginModal }: PropsInterface) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setQuery = useQueryUpdate();
  const setFrontQuery = useFrontQueryUpdate();
  const [showMobileSection, setShowMobileSection] = useState(true);
  const [mobile, setMobile] = useState<string | number>("");
  const [countDownTarget, setCountDownTarget] = useState(0);
  const [isResendActive, setIsResendActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const closeModal = () => {
    setFrontQuery({ login: null });
  };

  const handleLogin = async (data: { mobile_number: string }) => {
    setIsLoading(true);
    const response = await mobileCheckApi({
      mobile_number: Number(data.mobile_number),
    });
    setIsLoading(false);
    if (response.success) {
      setShowMobileSection(false);
      setMobile(response.data.mobile_number);
      if (countDownTarget == 0) setCountDownTarget(Date.now() + 2 * 60 * 1000);
      return;
    }
    showApiErrors(response);
  };

  const handleCodeVerification = async (data: { code: string | number }) => {
    setIsLoading(true);
    const response = await mobileCodeCheckApi({
      mobile_number: Number(mobile),
      otp: Number(data.code),
    });
    setIsLoading(false);
    if (response.success) {
      setQuery({ login: null });

      const nextPath = searchParams.get("next");
      const safeNextPath =
        nextPath && nextPath.startsWith("/") && !nextPath.startsWith("//")
          ? nextPath
          : "/";
      router.replace(safeNextPath);
      router.refresh();
    }
    showApiErrors(response);
  };

  const handleResend = async () => {
    setIsLoading(true);
    const response = await resendCodeApi({ mobile_number: Number(mobile) });
    setIsLoading(false);
    if (response.success) {
      setCountDownTarget(Date.now() + 2 * 60 * 1000);
      setIsResendActive(false);
    }
    showApiErrors(response);
  };

  return (
    <BoxModalLayout isOpen={showLoginModal} onClose={closeModal} bg="bg-body">
      <div className="flex flex-col gap-5 lg:w-121.25 md:h-full">
        <div className="w-full flex justify-center">
          <Logo />
        </div>
        <div className="grid gap-2.5 p-5 rounded-md bg-white">
          <h2 className="font-semibold text-md leading-5 tracking-[0.005em] text-text-black">
            Login and register to shop
          </h2>
          <span className="font-normal text-xs leading-5 tracking-[0.005em] text-text-gray">
            Shop digitally with ease
          </span>
          {showMobileSection ? (
            <Formik
              initialValues={{
                mobile_number: "",
              }}
              validationSchema={LoginValidation}
              onSubmit={(values) => handleLogin(values)}
            >
              {({ errors, touched }) => (
                <Form className="flex flex-col gap-5">
                  <div className="grid gap-2.5">
                    <label className="font-normal text-xs leading-5 tracking-[0.005em] text-text-black">
                      mobile Number
                    </label>
                    <div>
                      <div
                        className={`flex gap-2.5 rounded-md border border-stroke py-2 px-1 ${errors.mobile_number && "border-red!"}`}
                      >
                        <OutlineMobileIcon />
                        <Field
                          name="mobile_number"
                          type="number"
                          className="grow [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                          placeholder="Enter Mobile Number"
                        />
                      </div>
                      <div className="min-h-6 text-left">
                        <span className="text-red font-normal text-xs">
                          {errors.mobile_number && errors.mobile_number}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 flex items-end">
                    <SubmitBtn
                      label="continue"
                      bg="secondary"
                      isLoading={isLoading}
                    />
                  </div>
                </Form>
              )}
            </Formik>
          ) : (
            <Formik
              initialValues={{
                code: "",
              }}
              validationSchema={LoginCodeValidation}
              onSubmit={(values) => handleCodeVerification(values)}
            >
              {({ errors, touched }) => (
                <Form className="flex flex-col gap-5">
                  <div className="grid gap-2.5">
                    <div className="flex gap-2.5 font-normal text-xs leading-5 tracking-[0.005em] text-text-black">
                      <label className="">
                        mobile Number(
                        {mobile})
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowMobileSection(true)}
                      >
                        edit Mobile Number
                      </button>
                    </div>
                    <div className="grid gap-2.5">
                      <OtpInput name="code" length={6} />
                      <div className="flex items-center justify-between font-normal text-xs leading-5 tracking-[0.005em] text-text-gray">
                        <span>Enter the code sent.</span>
                        {!isResendActive ? (
                          <span>
                            resend in(
                            <CountDown
                              format="MS"
                              targetDate={countDownTarget}
                              onComplete={() => setIsResendActive(true)}
                            />
                            )
                          </span>
                        ) : (
                          <button type="button" onClick={handleResend}>
                            resend
                          </button>
                        )}
                      </div>
                      <div className="min-h-6 text-left">
                        <span className="text-red font-normal text-xs">
                          {errors.code && errors.code}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 flex items-end">
                    <SubmitBtn
                      label="confirm code"
                      bg="secondary"
                      isLoading={isLoading}
                    />
                  </div>
                </Form>
              )}
            </Formik>
          )}
          <span className="font-normal text-xs leading-6.5 tracking-[0.26px] text-text-gray">
            By logging in or registering on Lomax, you accept{" "}
            <Link href="/policies" className="text-red">
              the terms and conditions{" "}
            </Link>
            of use of Lomax services.
          </span>
        </div>
      </div>
    </BoxModalLayout>
  );
};

export default LoginModal;
