import React from "react";
// import axios from "axios";
import { backendUrl } from "../constants/constants";
import Loading from "../loading";

const page = async () => {
  interface Post {
    policyTitle: string;
    policyData: string;
    updatedAt: string;
  }

  let post: Post[] | null = null;
  try {
    // const response = await axios.get(`${backendUrl}/api/v1/privacy-policy`, {
    //   headers: {
    //     "Cache-Control": "public, max-age=60", // This sets a 5-minute cache time
    //   },
    // });
    // if (response.data.data) {
    //   post = response.data.data;
    // } else {
    //   console.error("Failed to fetch policy data:", response.statusText);
    // }

        const response = await fetch(`${backendUrl}/api/v1/privacy-policy`, {
          next: {
            revalidate: 60 * 5,
          },
        });
        if (!response.ok) {
          console.error("Failed to fetch privacy pol data:", response.statusText);
        }
    
        const data = await response.json();
        post = data.data;
        // console.log('privacy pol post ===== ', post)
  } catch (error) {
    console.error("Error fetching policy data:", error);
  }
  // console.log("response from privscy policy", post);
  if (!post || post.length === 0) {
    return <Loading />;
  }

  // const formattedDate = new Date(post[0]?.updatedAt).toLocaleDateString(
  //   "en-US",
  //   {
  //     year: "numeric",
  //     month: "short",
  //     day: "numeric",
  //   }
  // );

  return (
    <div className="mt-[120px] mb-10 xl:mt-[168px] max-w-[950px] mx-auto px-4  post-content">
      <div>
        <h1 className="text-[60px] leading-[80px] xl:text-6xl font-semibold text-[#000915]">
          {/* {post[0]?.policyTitle} */}
          Privacy Policy
        </h1>
        <p className="pt-5 text-[18px] leading-[32px]">
          {/* Last Updated: <span>{formattedDate}</span> */}
          Protecting your private information is our priority. This Statement of
          Privacy applies to <b> www.axiomsolinc.com</b>, and Axiom Consulting and
          governs data collection and usage. For the purposes of this Privacy
          Policy, unless otherwise noted, all references to Axiom Consulting
          include <b> www.axiomsolinc.com</b>. The Axiom Consulting website is a
          Software Development, Technology Consulting, Professional Staffing,
          Offshoring site. By using the Axiom Consulting website, you consent to
          the data practices described in this statement.
        </p>
      </div>

      <div
        className="text-gray-500 mt-5 post-content"
        // dangerouslySetInnerHTML={{ __html: post[0]?.policyData }}
      >
        <h4 className="text-[40px] leading-[52px]">Collection of your Personal Information</h4>
        <p className="text-[18px] leading-[32px]">
          In order to better provide you with products and services offered,
          Axiom Consulting may collect personally identifiable information, such
          as your: <br />
          - First and Last Name <br />
          - Mailing Address <br />
          - E-mail Address <br />
          - Phone Number <br />
          - Employer <br />
          - Job Title <br /> <br />
          We do not collect any personal information about you unless you
          voluntarily provide it to us. However, you may be required to provide
          certain personal information to us when you elect to use certain
          products or services. These may include: <br /> (a) registering for an
          account; <br /> (b) entering a sweepstakes or contest sponsored by us or one
          of our partners;<br /> (c) signing up for special offers from selected third
          parties;<br /> (d) sending us an email message; <br />(e) submitting your credit
          card or other payment information when ordering and purchasing
          products and services.  <br /> <br />To wit, we will use your information for, but
          not limited to, communicating with you in relation to services and/or
          products you have requested from us. We also may gather additional
          personal or non-personal information in the future.
        </p>
      </div>

      <div>
        <h4 className="text-[40px] leading-[52px]">Use of your Personal Information</h4>
        <p className="text-[18px] leading-[32px]">
          Axiom Consulting collects and uses your personal information to
          operate and deliver the services you have requested.
        </p>
        <p className="text-[18px] leading-[32px]">
          Axiom Consulting may also use your personally identifiable information
          to inform you of other products or services available from Axiom
          Consulting and its affiliates.
        </p>
      </div>

      <div>
        <h4 className="text-[40px] leading-[52px]">Sharing Information with Third Parties</h4>
        <p className="text-[18px] leading-[32px]">
          Axiom Consulting does not sell, rent or lease its customer lists to
          third parties.
        </p>
        <p className="text-[18px] leading-[32px]">
          Axiom Consulting may share data with trusted partners to help perform
          statistical analysis, send you email or postal mail, provide customer
          support, or arrange for deliveries. All such third parties are
          prohibited from using your personal information except to provide
          these services to Axiom Consulting, and they are required to maintain
          the confidentiality of your information.
        </p>
        <p className="text-[18px] leading-[32px]">
          Axiom Consulting may disclose your personal information, without
          notice, if required to do so by law or in the good faith belief that
          such action is necessary to: <br />(a) conform to the edicts of the law or
          comply with legal process served on Axiom Consulting or the site; <br />(b)
          protect and defend the rights or property of Axiom Consulting; and/or
          <br /> (c) act under exigent circumstances to protect the personal safety of
          users of Axiom Consulting, or the public.
        </p>
      </div>

      <div>
        <h4 className="text-[40px] leading-[52px]">Tracking User Behavior</h4>
        <p className="text-[18px] leading-[32px]">
          Axiom Consulting may keep track of the websites and pages our users
          visit within Axiom Consulting, in order to determine what Axiom
          Consulting services are the most popular. This data is used to deliver
          customized content and advertising within Axiom Consulting to
          customers whose behavior indicates that they are interested in a
          particular subject area.
        </p>
        <h4 className="text-[40px] leading-[52px]">Automatically Collected Information</h4>
        <p className="text-[18px] leading-[32px]">
          Information about your computer hardware and software may be
          automatically collected by Axiom Consulting. This information can
          include: your IP address, browser type, domain names, access times and
          referring website addresses. This information is used for the
          operation of the service, to maintain quality of the service, and to
          provide general statistics regarding use of the Axiom Consulting
          website.
        </p>
        <h4 className="text-[40px] leading-[52px]">Links</h4>
        <p className="text-[18px] leading-[32px]">
          This website contains links to other sites. Please be aware that we
          are not responsible for the content or privacy practices of such other
          sites. We encourage our users to be aware when they leave our site and
          to read the privacy statements of any other site that collects
          personally identifiable information.
        </p>
      </div>
      <div>
        <h4 className="text-[40px] leading-[52px]">Right to Deletion</h4>
        <p className="text-[18px] leading-[32px]">
          Subject to certain exceptions set out below, on receipt of a
          verifiable request from you, we will:
        </p>
        <ul className="">
          <li className="">Delete your personal information from our records; and</li>
          <li>
            Direct any service providers to delete your personal information
            from their records.
          </li>
        </ul>
        <p className="text-[18px] leading-[32px]">
          Please note that we may not be able to comply with requests to delete
          your personal information if it is necessary to:
        </p>
        <ul>
          <li>
            Complete the transaction for which the personal information was
            collected, fulfill the terms of a written warranty or product recall
            conducted in accordance with federal law, provide a good or service
            requested by you, or reasonably anticipated within the context of
            our ongoing business relationship with you, or otherwise perform a
            contract between you and us;
          </li>
          <li>
            Detect security incidents, protect against malicious, deceptive,
            fraudulent, or illegal activity; or prosecute those responsible for
            that activity;
          </li>
          <li>
            Debug to identify and repair errors that impair existing intended
            functionality;
          </li>
          <li>
            Exercise free speech, ensure the right of another consumer to
            exercise his or her right of free speech, or exercise another right
            provided for by law;
          </li>
          <li>
            Comply with the California Electronic Communications Privacy Act;
          </li>
          <li>
            Engage in public or peer-reviewed scientific, historical, or
            statistical research in the public interest that adheres to all
            other applicable ethics and privacy laws, when our deletion of the
            information is likely to render impossible or seriously impair the
            achievement of such research, provided we have obtained your
            informed consent;
          </li>
          <li>
            Enable solely internal uses that are reasonably aligned with your
            expectations based on your relationship with us;
          </li>
          <li>Comply with an existing legal obligation; or</li>
          <li>
            Otherwise use your personal information, internally, in a lawful
            manner that is compatible with the context in which you provided the
            information.
          </li>
        </ul>
      </div>
      <div>
        <h4 className="text-[40px] leading-[52px]">Children Under Thirteen</h4>
        <p className="text-[18px] leading-[32px]">
          Axiom Consulting does not knowingly collect personally identifiable
          information from children under the age of thirteen. If you are under
          the age of thirteen, you must ask your parent or guardian for
          permission to use this website.
        </p>
      </div>
      <div>
        <h4 className="text-[40px] leading-[52px]">E-mail Communications</h4>
        <p className="text-[18px] leading-[32px]">
          From time to time, Axiom Consulting may contact you via email for the
          purpose of providing announcements, promotional offers, alerts,
          confirmations, surveys, and/or other general communication. In order
          to improve our Services, we may receive a notification when you open
          an email from Axiom Consulting or click on a link therein.
        </p>
        <p className="text-[18px] leading-[32px]">
          If you would like to stop receiving marketing or promotional
          communications via email from Axiom Consulting, you may opt out of
          such communications by clicking on the UNSUBSCRIBE button.
        </p>
      </div>
      <div>
        <h4 className="text-[40px] leading-[52px]">Changes to this Statement</h4>
        <p className="text-[18px] leading-[32px]">
          Axiom Consulting reserves the right to change this Privacy Policy from
          time to time. We will notify you about significant changes in the way
          we treat personal information by sending a notice to the primary email
          address specified in your account, by placing a prominent notice on
          our website, and/or by updating any privacy information. Your
          continued use of the website and/or Services available after such
          modifications will constitute your: (a) acknowledgment of the modified
          Privacy Policy; and (b) agreement to abide and be bound by that
          Policy.
        </p>
      </div>

      <div>
        <h4 className="text-[40px] leading-[52px]">Contact Information</h4>
        <p className="text-[18px] leading-[32px]">
          Axiom Consulting welcomes your questions or comments regarding this
          Statement of Privacy. If you believe that Axiom Consulting has not
          adhered to this Statement, please contact Axiom Consulting at:
        </p>
        <p className="text-[18px] leading-[32px]">
          Axiom Consulting <br /> 2768 Sepulveda Blvd #1062 <br /> Torrance,
          California 90505
        </p>
        <p className="text-[18px] leading-[32px]">
          <span className="font-bold"> Email Address:</span> <br />{" "}
          Info@axiomsolinc.com <br /> <br />
          <span className="font-bold"> Telephone number:</span> <br />{" "}
          3107073291 <br /> <br />
          Effective as of April 01, 2023
        </p>
      </div>
    </div>
  );
};

export default page;
