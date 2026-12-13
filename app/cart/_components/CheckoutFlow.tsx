"use client";
import { CartCheckoutValidation } from "@/app/products/[slug]/schema/ValidationSchema";
import { Field, Form, Formik } from "formik";

interface CheckoutDataInterface {
  description: string;
}

const CheckoutFlow = () => {
  const handleCheckout = (data: CheckoutDataInterface) => {};
  return (
    <Formik
      initialValues={{
        description: "",
      }}
      validationSchema={CartCheckoutValidation}
      onSubmit={(values) => handleCheckout(values)}
    >
      {() => (
        <Form>
          <div className="p-2.5 pt-5 bg-white rounded-md">
            <div className="relative">
              <label className="absolute top-0 left-[3%] -translate-y-1/2 px-2 bg-white font-normal text-xs text-text-black leading-[21.6px]">
                Optional description
              </label>
              <Field
                name="description"
                as="textarea"
                placeholder="Please write to us in this section if you have any clarifications or requests."
                className="w-full p-5 bg-white rounded-lg border border-text-black outline-0"
              />
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default CheckoutFlow;
