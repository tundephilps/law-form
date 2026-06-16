import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const { data: emailData, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: ["averyyomade@gmail.com"],
      subject: "New Applicant Submission",
      html: `
      <h2>New Rental Application Submission</h2>
    
      <p><strong>Reference Number:</strong> ${data.referenceNumber || "N/A"}</p>
      <p><strong>Status:</strong> ${data.status || "N/A"}</p>
    
      <p><strong>First Name:</strong> ${data.firstName || "N/A"}</p>
      <p><strong>Last Name:</strong> ${data.lastName || "N/A"}</p>
      <p><strong>Gender:</strong> ${data.gender || "N/A"}</p>
    
      <p><strong>Phone Number:</strong> ${data.phoneNumber || "N/A"}</p>
      <p><strong>Email Address:</strong> ${data.emailAddress || "N/A"}</p>
    
      <p><strong>Relationship Status:</strong> ${
        data.relationshipStatus || "N/A"
      }</p>
      <p><strong>Current Address:</strong> ${data.currentAddress || "N/A"}</p>
      <p><strong>Date of Birth:</strong> ${data.dateOfBirth || "N/A"}</p>
    
      <hr />
    
      <p><strong>Employer:</strong> ${data.employer || "N/A"}</p>
      <p><strong>Length of Employment:</strong> ${
        data.lengthOfEmployment || "N/A"
      }</p>
      <p><strong>Employer Phone Number:</strong> ${
        data.employerPhoneNumber || "N/A"
      }</p>
      <p><strong>Monthly Income:</strong> ${data.monthlyIncome || "N/A"}</p>
      <p><strong>Current Credit Score:</strong> ${
        data.currentCreditScore || "N/A"
      }</p>
    
      <hr />
    
      <p><strong>Do You Smoke?:</strong> ${data.doYouSmoke || "N/A"}</p>
    
      <p><strong>Number Of Occupants:</strong> ${
        data.numberOfOccupants || "N/A"
      }</p>
      <p><strong>Additional Occupants:</strong> ${
        data.additionalOccupants || "N/A"
      }</p>
    
      <p><strong>Do You Have Pets?:</strong> ${data.doYouHavePets || "N/A"}</p>
    
      <p><strong>Desired Move-In Date:</strong> ${
        data.desiredMoveInDate || "N/A"
      }</p>
    
      <p><strong>Ever Evicted?:</strong> ${data.everEvicted || "N/A"}</p>
    
      <p><strong>Bankruptcy:</strong> ${data.bankruptcy || "N/A"}</p>
    
      <p><strong>Security Deposit Date:</strong> ${
        data.securityDepositDate || "N/A"
      }</p>
    
      <p><strong>Lease Agreement:</strong> ${data.leaseAgreement || "N/A"}</p>
    
      <p><strong>Previous Rental History:</strong> ${
        data.previousRentalHistory || "N/A"
      }</p>
    
      <p><strong>Payment Method:</strong> ${data.paymentMethod || "N/A"}</p>
    
      <p><strong>Reason For Moving:</strong></p>
      <p>${data.reasonForMoving || "N/A"}</p>
    
      <hr />
    
      <p><strong>Signature:</strong> ${data.signature || "N/A"}</p>
    `,
    });

    if (error) {
      console.error("Resend Error:", error);
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true, id: emailData?.id });
  } catch (error: any) {
    console.error("Server Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Internal server error",
      },
      { status: 500 }
    );
  }
}
