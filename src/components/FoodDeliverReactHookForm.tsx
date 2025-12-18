import { useForm } from "react-hook-form";

interface FoodDeliveryFormInterface {
  customerName: string;
  mobile: string;
}

const FoodDeliveryReactHookForm = () => {
  const { register, handleSubmit } = useForm<FoodDeliveryFormInterface>();

  const onSubmit = (formData: FoodDeliveryFormInterface) => {
    console.log("Form Data: ", formData);
  };

  return (
    <form autoComplete="off" onSubmit={handleSubmit(onSubmit)}>
      <div className="form-floating mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Customer Name"
          {...register("customerName")}
        />
        <label>Customer Name</label>
      </div>
      <div className="form-floating mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Mobile"
          {...register("mobile")}
        />
        <label>Mobile</label>
      </div>
      <button className="btn btn-primary" type="submit">
        Submit
      </button>
    </form>
  );
};

export default FoodDeliveryReactHookForm;
