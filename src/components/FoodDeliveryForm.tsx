import { useState, type ChangeEvent, type SyntheticEvent } from "react";

interface FoodDeliveryFormInterface {
  customerName: string;
  mobile: string;
}

interface FoodDeliveryFormErrorsInterface {
  customerName: string;
  mobile: string;
}

const FoodDeliveryForm = () => {
  const [values, setValues] = useState<FoodDeliveryFormInterface>({
    customerName: "",
    mobile: "",
  });
  const [errors, setErrors] = useState<FoodDeliveryFormErrorsInterface>({
    customerName: "",
    mobile: "",
  });

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
  };

  const validateForm = () => {
    const tempErrors: FoodDeliveryFormErrorsInterface = {
      customerName: "",
      mobile: "",
    };
    if (values.customerName === "") {
      tempErrors.customerName = "Customer Name is Empty";
    }
    if (values.mobile === "") {
      tempErrors.mobile = "Mobile Number is Empty";
    }

    setErrors(tempErrors);
    console.log(tempErrors);
    return Object.values(errors).every((x) => x === "");
  };

  const onSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateForm();
    if (validation) {
      console.log("Form is Invalid");
    } else {
      console.log("Form Values: ", values);
    }
  };

  return (
    <form autoComplete="off" onSubmit={onSubmit}>
      <div className="form-floating mb-3">
        <input
          type="text"
          name="customerName"
          className="form-control"
          placeholder="Customer Name"
          value={values.customerName}
          onChange={handleInputChange}
        />
        <label>Customer Name</label>
      </div>
      <div className="form-floating mb-3">
        <input
          type="text"
          name="mobile"
          className="form-control"
          placeholder="Mobile"
          value={values.mobile}
          onChange={handleInputChange}
        />
        <label>Mobile</label>
      </div>
      <button className="btn btn-primary" type="submit">
        Submit
      </button>
    </form>
  );
};

export default FoodDeliveryForm;
