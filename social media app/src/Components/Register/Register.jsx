import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import * as zod from "zod";

const schema = zod
  .object({
    name: zod
      .string()
      .min(3, "min lenth is 3 chars")
      .max(10, "max lenth is 10 chars")
      .nonempty("name input is requerd"),
    email: zod
      .email()
      .regex(/^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/, "...")
      .nonempty("email input is requerd"),
    password: zod
      .string()
      .regex(/^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/)
      .nonempty("password input is requerd"),

    rePassword: zod
      .string()
      .nonempty("password & confirm password is not match "),
    dateOfBirth: zod
      .string()
      .nonempty("date is requerd...")
      .refine((date) => {
        const userDate = new Date(date);
        const currentDate = new Date();
        if (currentDate.getFullYear - userDate.getFullYear >= 10) {
          return true;
        } else {
          return false;
        }
      }, "Date is not valid.."),
    //    zod.coerce.date().nonempty("date is requerd").refine((dateValue)=>{
    // const userDate=dateValue.getFullYear();
    // const currentDate=new Date();
    // return currentDate - userDate >= 18;

    //   },"invalid date...").transform((date)=>{})
  })
  .refine(
    (object) => {
      if (object.password === object.rePassword) {
        return true;
      } else {
        return false;
      }
    },
    {
      error: "password & confirmation password is not match",
      path: ["rePassword"],
    },
  );

export default function Register() {
  // function handelSubmit(event){
  //   event.preventDefault();
  //   console.log("submit");
  // }
  // const [name, setname] = useState("")
  // function changeinput(e){
  //  setname(e.target.value)
  // }
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },

    resolver: zodResolver(schema),
    mode: "onChange",
  });
  const { register, handleSubmit, formState } = form;

  function handelRegister(values) {
    console.log(values);
  }

  return (
    <>
      <div className=" text-center p-3 mt-10 ">
        <h1 className="text-blue-950 text-5xl font-bold  p-3">Register Now</h1>

        <form
          className="max-w-md mx-auto"
          onSubmit={handleSubmit(handelRegister)}
        >
          <div className="relative z-0 w-full mb-5 group mt-5">
            <input
              // onChange={(e)=>changeinput(e)}
              // value={name}
              {...register(
                "name",
                //   , {
                //   required: { value: true, message: "name input is requierd" },
                //   minLength: { value: 3, message: "minLength is 3 char" },
                //   maxLength: { value: 5, message: "maxLength is 5 char" },
                // }
              )}
              type="text"
              // name="name"
              id="name"
              className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent
               border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            />
            <label
              htmlFor="name"
              className="absolute start-1  text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 
               peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
                peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto text-blue-950 font-bold"
            >
              Enter Your Name
            </label>
            {formState.errors.name && formState.touchedFields.name && (
              <p className="bg-slate-100 w-full text-center text-red-400 text-xl font-bold p-1 mt-1 rounded-2xl">
                {formState.errors.name?.message}
              </p>
            )}
          </div>
          <div className="relative z-0 w-full mb-5 group mt-5">
            <input
              {...register(
                "email",
                //  ,{
                //   pattern: {
                //     value: /^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/,
                //     message: `The email couldn't start or finish with a dot
                //               The email shouldn't contain spaces into the string
                //               The email shouldn't contain special chars (<:, *,ecc)
                //               The email could contain dots in the middle of mail address before the @
                //               The email could contain a double doman ( '.de.org' or similar rarity)`,
                //   },
                // }
              )}
              type="email"
              // name="email"
              id="email"
              className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent
               border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            />
            <label
              htmlFor="email"
              className="absolute start-1 top-0 text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0]
               peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
                peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto text-blue-950 font-bold"
            >
              Enter Your Email
            </label>
            {formState.errors.email && (
              <p className="bg-slate-100 w-full text-center text-red-400 text-xl font-bold p-1 mt-1 rounded-2xl">
                {formState.errors.email?.message}
              </p>
            )}
          </div>
          <div className="relative z-0 w-full mb-5 group mt-5">
            <input
              {...register(
                "password",
                //   , {
                //   pattern: {
                //     value:
                //       /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
                //     message: `password must contain 1 number (0-9)
                //               password must contain 1 uppercase letters
                //               password must contain 1 lowercase letters
                //               password must contain 1 non-alpha numeric number
                //               password is 8-16 characters with no space`,
                //   },
                // }
              )}
              type="password"
              // name="password"
              id="password"
              className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent
               border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            />
            <label
              htmlFor="password"
              className="absolute start-1 top-0 text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0]
               peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
                peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto text-blue-950 font-bold"
            >
              Enter Your Password
            </label>
            {formState.errors.password && (
              <p className="bg-slate-100 w-full text-center text-red-400 text-xl font-bold p-1 mt-1 rounded-2xl">
                {formState.errors.password?.message}
              </p>
            )}
          </div>
          <div className="relative z-0 w-full mb-5 group mt-5">
            <input
              {...register(
                "rePassword",
                //   , {
                //   validate: function (rePasswordValue) {
                //     if (rePasswordValue === getValues("password")) {
                //       return true;
                //     } else {
                //       return "password & confirm password is not match..!";
                //     }
                //   },
                // }
              )}
              type="Password"
              // name="rePassword"
              id="rePassword"
              className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent
               border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            />
            <label
              htmlFor="rePassword"
              className="absolute start-1 top-0 text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0]
               peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
                peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto text-blue-950 font-bold"
            >
              Confirm Password
            </label>
            {formState.errors.rePassword && (
              <p className="bg-slate-100 w-full text-center text-red-400 text-xl font-bold p-1 mt-1 rounded-2xl">
                {formState.errors.rePassword?.message}
              </p>
            )}
          </div>
          <div className="relative z-0 w-full mb-5 group mt-5">
            <input
              {...register(
                "dateOfBirth",
                //   , {
                //   valueAsDate: true,
                //   validate: function (value) {
                //     const userDate = value.getFullYear(); //user date
                //     const currentDate = new Date().getFullYear(); //current date
                //     if (currentDate - userDate >= 18) {
                //       return true; //validation okay
                //     } else {
                //       return "date is not valid"; //false
                //     }
                //   },
                // }
              )}
              type="date"
              // name="dateOfBirth"
              id="dateOfBirth"
              className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent
               border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            />
            <label
              htmlFor="dateOfBirth"
              className="absolute start-1 top-0 text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0]
               peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
                peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto text-blue-950 font-bold"
            >
              Enter Your Date
            </label>
            {formState.errors.dateOfBirth &&
              formState.touchedFields.dateOfBirth && (
                <p className="bg-slate-100 w-full text-center text-red-400 text-xl font-bold p-1 mt-1 rounded-2xl">
                  {formState.errors.dateOfBirth?.message}
                </p>
              )}
          </div>
          <div className="flex gap-4">
            <div className="flex items-center mb-4">
              <input
                {...register(
                  "gender",
                  //   , {
                  //   pattern: {
                  //     value: /^(male|female)$/,
                  //     message: "Not Valid Gender",
                  //   },
                  // }
                )}
                id="male"
                type="radio"
                // name="gender"
                defaultValue="male"
                className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none cursor-pointer"
              />
              <label
                htmlFor="male"
                className="select-none ms-2 text-sm text-heading text-blue-950 font-bold "
              >
                Male
              </label>
            </div>
            <div className="flex items-center mb-4">
              <input
                {...register("gender")}
                id="female"
                type="radio"
                // name="gender"
                defaultValue="female"
                className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none cursor-pointer"
                checked
              />
              <label
                htmlFor="female"
                className="select-none ms-2 text-sm  text-heading text-blue-950 font-bold "
              >
                Female
              </label>
            </div>
          </div>
          {formState.errors.gender && (
            <p className="bg-slate-100 w-full text-center text-red-400 text-xl font-bold p-1 mt-1 rounded-2xl">
              {formState.errors.gender?.message}
            </p>
          )}

          <button
            type="submit"
            className="text-white bg-brand box-border border border-transparent w-full cursor-pointer rounded-lg font-bold text-lg bg-blue-950 hover:bg-blue-500 focus:ring-4 
       focus:ring-brand-medium shadow-xs leading-5 rounded-base  px-4 py-2.5 focus:outline-none"
          >
            Registr
          </button>
        </form>
      </div>
    </>
  );
}
