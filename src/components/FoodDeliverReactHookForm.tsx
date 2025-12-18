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

  const onErrors = (errors: unknown) => {
    console.log("Errors: ", errors);
  };

  return (
    <form autoComplete="off" onSubmit={handleSubmit(onSubmit, onErrors)}>
      <div className="form-floating mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Customer Name"
          {...register("customerName", {
            required: "Customer Name is Required.",
          })}
        />
        <label>Customer Name</label>
      </div>
      <div className="form-floating mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Mobile"
          {...register("mobile", { required: "Mobile Number is Required." })}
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
