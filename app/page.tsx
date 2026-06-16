"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
  referenceNumber: z.string().optional(),
  status: z.string().optional(),
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  gender: z.string().min(1, "Gender is required"),
  phoneNumber: z.string().min(10, "Valid phone number required"),
  relationshipStatus: z.string().min(1, "Relationship status is required"),
  currentAddress: z.string().min(5, "Current address is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  employer: z.string().min(2, "Employer name is required"),
  lengthOfEmployment: z.string().min(1, "Length of employment is required"),
  employerPhoneNumber: z.string().optional(),
  monthlyIncome: z.string().min(1, "Monthly income is required"),
  currentCreditScore: z.string().min(1, "Credit score is required"),
  emailAddress: z.string().email("Invalid email address"),
  doYouSmoke: z.string().min(1, "This field is required"),
  numberOfOccupants: z.string().min(1, "Number of occupants is required"),
  additionalOccupants: z.string().optional(),
  doYouHavePets: z.string().min(1, "This field is required"),
  desiredMoveInDate: z.string().min(1, "Desired move-in date is required"),
  everEvicted: z.string().min(1, "This field is required"),
  bankruptcy: z.string().min(1, "This field is required"),
  securityDepositDate: z.string().min(1, "Security deposit date is required"),
  leaseAgreement: z.string().min(1, "This field is required"),
  previousRentalHistory: z.string().optional(),
  paymentMethod: z.string().min(1, "Payment method is required"),
  reasonForMoving: z.string().min(5, "Reason for moving is required"),
  signature: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function ApplicantForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      referenceNumber: "",
      status: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    const response = await fetch("/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      alert("Form submitted successfully!");
      reset();
    } else {
      alert("Failed to submit form. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-3xl">
        <h1 className="text-3xl font-bold mb-8 text-gray-800 text-center">
          Rental Application Form
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Personal Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="First Name"
              register={register("firstName")}
              error={errors.firstName?.message}
            />
            <Input
              label="Last Name"
              register={register("lastName")}
              error={errors.lastName?.message}
            />
          </div>

          <Select
            label="Gender"
            register={register("gender")}
            options={["Male", "Female", "Other"]}
            error={errors.gender?.message}
          />

          <Input
            label="Phone Number"
            register={register("phoneNumber")}
            error={errors.phoneNumber?.message}
          />

          <Input
            label="Email Address"
            type="email"
            register={register("emailAddress")}
            error={errors.emailAddress?.message}
          />

          <Input
            label="Date of Birth"
            type="date"
            register={register("dateOfBirth")}
            error={errors.dateOfBirth?.message}
          />

          <Select
            label="Relationship Status"
            register={register("relationshipStatus")}
            options={["Single", "Married", "Divorced", "Widowed"]}
            error={errors.relationshipStatus?.message}
          />

          <Input
            label="Current Address"
            register={register("currentAddress")}
            error={errors.currentAddress?.message}
          />

          {/* Employment Information */}
          <h2 className="text-xl font-semibold mt-8 mb-4 text-gray-700">
            Employment Information
          </h2>
          <Input
            label="Employer"
            register={register("employer")}
            error={errors.employer?.message}
          />

          <Input
            label="Length of Employment"
            register={register("lengthOfEmployment")}
            error={errors.lengthOfEmployment?.message}
          />

          <Input
            label="Employer Phone Number"
            register={register("employerPhoneNumber")}
            error={errors.employerPhoneNumber?.message}
          />

          <Input
            label="Monthly Income"
            register={register("monthlyIncome")}
            error={errors.monthlyIncome?.message}
          />

          <Input
            label="Current Credit Score"
            register={register("currentCreditScore")}
            error={errors.currentCreditScore?.message}
          />

          {/* Additional Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Do You Smoke?"
              register={register("doYouSmoke")}
              options={["Yes", "No"]}
              error={errors.doYouSmoke?.message}
            />
            <Input
              label="Number of Occupants"
              register={register("numberOfOccupants")}
              error={errors.numberOfOccupants?.message}
            />
          </div>

          <Input
            label="Additional Occupants (if any)"
            register={register("additionalOccupants")}
          />

          <Select
            label="Do You Have Pets?"
            register={register("doYouHavePets")}
            options={["Yes", "No"]}
            error={errors.doYouHavePets?.message}
          />

          <Input
            label="Desired Move-In Date"
            type="date"
            register={register("desiredMoveInDate")}
            error={errors.desiredMoveInDate?.message}
          />

          <Select
            label="Have You Ever Been Evicted?"
            register={register("everEvicted")}
            options={["Yes", "No"]}
            error={errors.everEvicted?.message}
          />

          <Select
            label="Bankruptcy"
            register={register("bankruptcy")}
            options={["Yes", "No"]}
            error={errors.bankruptcy?.message}
          />

          <Input
            label="Security Deposit Date"
            type="date"
            register={register("securityDepositDate")}
            error={errors.securityDepositDate?.message}
          />

          <Select
            label="Lease Agreement"
            register={register("leaseAgreement")}
            options={["Long Term", "Short Term"]}
            error={errors.leaseAgreement?.message}
          />

          <Select
            label="Previous Rental History"
            register={register("previousRentalHistory")}
            options={["Yes", "No"]}
            error={errors.previousRentalHistory?.message}
          />

          <Select
            label="Payment Method"
            register={register("paymentMethod")}
            options={[
              "Apple Pay",
              "Cash App",
              "Zelle",
              "Bank Transfer",
              "Debit Card",
              "Credit Card",
            ]}
            error={errors.paymentMethod?.message}
          />

          <Input
            label="Reason for Moving"
            register={register("reasonForMoving")}
            error={errors.reasonForMoving?.message}
          />

          <Input
            label="Signature"
            register={register("signature")}
            error={errors.signature?.message}
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-lg transition disabled:opacity-70"
          >
            {isSubmitting ? "Submitting Application..." : "Submit Application"}
          </button>
        </form>
      </div>
    </div>
  );
}

function Input({
  label,
  register,
  error,
  type = "text",
}: {
  label: string;
  register: any;
  error?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="block mb-1 font-medium text-gray-700">{label}</label>
      <input
        type={type}
        {...register}
        className="w-full border border-gray-300 rounded-lg p-3 text-black focus:outline-none focus:border-blue-500"
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}

function Select({
  label,
  register,
  options,
  error,
}: {
  label: string;
  register: any;
  options: string[];
  error?: string;
}) {
  return (
    <div>
      <label className="block mb-1 font-medium text-gray-700">{label}</label>
      <select
        {...register}
        className="w-full border border-gray-300 rounded-lg p-3 text-black bg-white focus:outline-none focus:border-blue-500"
      >
        <option value="">Select an option</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
