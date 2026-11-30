import { useDispatch, useSelector } from "react-redux";
import { RenderSteps } from "./RenderSteps";
import { AddressSection } from "./AddressSection";
import { PaymentSection } from "./PaymentSection";
import { ReviewOrder } from "./ReviewOrder";
import { useEffect } from "react";
import { resetOrder } from "../../../../slices/orderSlice";
import { getCartDetails } from "../../../../services/operations/cartApi";
import { Navigate, useNavigate } from "react-router-dom";

export const Checkout = () => {
  const navigate = useNavigate();
  const { step } = useSelector((state) => state.order);
  const { cart } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(resetOrder());
  }, [dispatch]);

  useEffect(() => {
    dispatch(getCartDetails());
  }, [dispatch]);

  useEffect(() => {
    if (!cart) {
      navigate("/cart");
    }
  }, [dispatch]);

  return (
    <div className="w-full p-4">
      <div className="flex p-4 max-w-lg rounded-lg flex-col gap-y-4 bg-white mx-auto">
        <RenderSteps />
        <div className="h-px border border-gray-200"></div>
        <div hidden={step !== 1}>
          <AddressSection />
        </div>
        <div hidden={step !== 2}>
          <PaymentSection />
        </div>
        <div hidden={step !== 3}>
          <ReviewOrder />
        </div>
      </div>
    </div>
  );
};
